import { slugify, tokenizeSearchText } from './strategies.js';

export class GroupNode {
  constructor({ key, label, displayLabel = null, slug = null, href = null, index = 0, type = 'group' }) {
    this.key = key;
    this.label = label;
    this.displayLabel = displayLabel || label;
    this.slug = slug || slugify(key);
    this.href = href;
    this.index = index;
    this.type = type; // 'group' | 'static'
    this.packs = [];
    this.children = new Map(); // sub-key -> GroupNode
    this.navEl = null;
  }

  getOrCreateChild(name) {
    let child = this.children.get(name);
    if (!child) {
      child = new GroupNode({ key: name, label: name });
      this.children.set(name, child);
    }
    return child;
  }

  allPacks(acc = new Set()) {
    for (const pack of this.packs) acc.add(pack);
    for (const child of this.children.values()) child.allPacks(acc);
    return acc;
  }

  matchingPacks(matcher, groupLabelMatches = false, acc = new Set()) {
    if (groupLabelMatches) {
      return this.allPacks(acc);
    }
    for (const pack of this.packs) {
      if (matcher(pack)) acc.add(pack);
    }
    for (const child of this.children.values()) {
      child.matchingPacks(matcher, false, acc);
    }
    return acc;
  }
}

function parseCategoriesJson(raw) {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function parsePackElement(el) {
  const id = el.dataset.pack || '';
  const idLower = id.toLowerCase();
  const sortKey = idLower.startsWith('vl.') ? id.slice(3) : id;
  const categories = parseCategoriesJson(el.dataset.categories);
  const owners = Array.from(el.querySelectorAll('.owners a'))
    .map((a) => a.textContent.trim().replace(/,\s*$/, ''))
    .filter(Boolean);

  return {
    id,
    idLower,
    sortKey,
    categories,
    owners,
    firstPublished: Number.parseInt(el.dataset.firstPublished, 10) || 0,
    lastPublished: Number.parseInt(el.dataset.lastPublished, 10) || 0,
    downloads: Number.parseInt(el.dataset.downloadcount, 10) || 0,
    deprecated: el.dataset.deprecated === 'true',
    sponsor: el.dataset.sponsor === 'true',
    searchTokens: tokenizeSearchText(el.dataset.search, categories),
    el,
  };
}

export function parsePacksFromContainer(container) {
  const byId = new Map();
  const articles = container.querySelectorAll('article.packItem');

  for (const el of articles) {
    const id = el.dataset.pack;
    if (!id || byId.has(id)) continue;
    byId.set(id, parsePackElement(el));
  }

  return Array.from(byId.values());
}

export class Catalog {
  constructor({ mode, scope, initialCategory, packsUrl, tocEl, contentEl, ownerTemplate }) {
    this.mode = mode; // 'packs' | 'extensions'
    this.scope = scope; // 'all' | 'category'
    this.initialCategory = initialCategory;
    this.packsUrl = packsUrl;
    this.ownerTemplate = ownerTemplate;

    this.packs = parsePacksFromContainer(contentEl);
    this.categoryMeta = this.readCategoryMetaFromToc(tocEl);
    this.staticNodes = new Map();
    this.categoryGroups = new Map();
    this.ownerGroups = new Map();
    this.aliasToKey = new Map();
    this.hydrationPromise = null;

    this.rebuildIndexes();
  }

  readCategoryMetaFromToc(tocEl) {
    const meta = [];
    const links = tocEl.querySelectorAll('[data-category-menu]');
    links.forEach((el, index) => {
      meta.push({
        key: el.dataset.categoryMenu,
        label: el.dataset.title || el.dataset.categoryMenu,
        type: el.dataset.type === 'static' ? 'static' : 'group',
        href: el.getAttribute('href'),
        index,
        navEl: el,
      });
    });
    return meta;
  }

  registerAlias(alias, canonicalKey) {
    if (!alias) return;
    this.aliasToKey.set(alias, canonicalKey);
    this.aliasToKey.set(alias.toLowerCase(), canonicalKey);
    this.aliasToKey.set(slugify(alias), canonicalKey);
  }

  resolveKey(rawKey, navMode = 'categories') {
    if (!rawKey) return null;
    const decoded = String(rawKey).trim();
    if (!decoded) return null;

    if (navMode === 'owners') {
      if (this.ownerGroups.has(decoded)) return decoded;
      const lower = decoded.toLowerCase();
      for (const key of this.ownerGroups.keys()) {
        if (key.toLowerCase() === lower) return key;
      }
      return null;
    }

    if (this.categoryGroups.has(decoded)) return decoded;
    if (this.staticNodes.has(decoded)) return decoded;
    return (
      this.aliasToKey.get(decoded) ||
      this.aliasToKey.get(decoded.toLowerCase()) ||
      this.aliasToKey.get(slugify(decoded)) ||
      null
    );
  }

  getNode(key, navMode = 'categories') {
    if (navMode === 'owners') {
      return this.ownerGroups.get(key) || null;
    }
    return this.categoryGroups.get(key) || this.staticNodes.get(key) || null;
  }

  getActivePackCount() {
    let count = 0;
    for (const pack of this.packs) {
      if (!pack.deprecated) count++;
    }
    return count;
  }

  getCategoryHref(key) {
    if (this.mode === 'extensions') {
      return key === 'All' ? '/extensions/' : `/extensions/?c=${encodeURIComponent(key)}`;
    }
    if (key === 'All') return '/packs/';
    if (this.staticNodes.has(key)) return `/packs/?c=${encodeURIComponent(key)}`;
    return `/packs/categories/${slugify(key)}/`;
  }

  rebuildIndexes() {
    this.categoryGroups = new Map();
    this.ownerGroups = new Map();
    this.staticNodes = new Map();
    this.aliasToKey = new Map();

    // Seed category and static nodes from the server-rendered sidebar metadata.
    for (const entry of this.categoryMeta) {
      if (entry.type === 'static') {
        const node = new GroupNode({
          key: entry.key,
          label: entry.label,
          href: entry.href,
          index: entry.index,
          type: 'static',
        });
        node.navEl = entry.navEl;
        this.staticNodes.set(entry.key, node);
        this.registerAlias(entry.key, entry.key);
        this.registerAlias(entry.label, entry.key);
      } else {
        const isSponsor = entry.key === 'Packs to Sponsor';
        const node = new GroupNode({
          key: entry.key,
          label: entry.key,
          displayLabel: isSponsor ? 'Packs to sponsor \u2665' : entry.key,
          href: entry.href,
          index: entry.index,
          type: 'group',
        });
        node.navEl = entry.navEl;
        this.categoryGroups.set(entry.key, node);
        this.registerAlias(entry.key, entry.key);
        if (isSponsor) {
          this.registerAlias('toSponsor', entry.key);
          this.registerAlias('Packs to Sponsor &#9829;', entry.key);
          this.registerAlias('Packs to sponsor', entry.key);
        }
      }
    }

    const activePacks = [];
    const deprecatedPacks = [];

    for (const pack of this.packs) {
      if (pack.deprecated) {
        deprecatedPacks.push(pack);
      } else {
        activePacks.push(pack);
      }
    }

    const ensureCategory = (name) => {
      let node = this.categoryGroups.get(name);
      if (!node) {
        node = new GroupNode({
          key: name,
          label: name,
          href: this.getCategoryHref(name),
          index: this.categoryGroups.size,
        });
        this.categoryGroups.set(name, node);
        this.registerAlias(name, name);
      }
      return node;
    };

    const allNode = this.categoryGroups.get('All');
    if (allNode) allNode.packs = activePacks;

    const sponsorNode = this.categoryGroups.get('Packs to Sponsor');
    if (sponsorNode) sponsorNode.packs = activePacks.filter((p) => p.sponsor);

    const deprecatedNode = this.categoryGroups.get('Deprecated');
    if (deprecatedNode) deprecatedNode.packs = deprecatedPacks;

    for (const pack of activePacks) {
      if (!pack.categories.length) {
        ensureCategory('Unsorted').packs.push(pack);
      } else {
        for (const path of pack.categories) {
          const [parent, child] = path;
          if (!parent) continue;
          const parentNode = ensureCategory(parent);
          if (child) {
            parentNode.getOrCreateChild(child).packs.push(pack);
          } else {
            parentNode.packs.push(pack);
          }
        }
      }

      for (const ownerName of pack.owners) {
        let ownerNode = this.ownerGroups.get(ownerName);
        if (!ownerNode) {
          ownerNode = new GroupNode({
            key: ownerName,
            label: ownerName,
            href:
              this.mode === 'extensions'
                ? `/extensions/?o=${encodeURIComponent(ownerName)}`
                : `/packs/?o=${encodeURIComponent(ownerName)}`,
            index: this.ownerGroups.size,
          });
          if (this.ownerTemplate) {
            const el = this.ownerTemplate.cloneNode(true);
            el.removeAttribute('data-owner-template');
            el.dataset.categoryMenu = ownerName;
            el.setAttribute('href', ownerNode.href);
            const nameSpan = el.querySelector('.name');
            if (nameSpan) nameSpan.textContent = ownerName;
            ownerNode.navEl = el;
          }
          this.ownerGroups.set(ownerName, ownerNode);
        }
        ownerNode.packs.push(pack);
      }
    }
  }

  hydrateFromFullPage() {
    if (this.scope === 'all') {
      return Promise.resolve(true);
    }
    if (this.hydrationPromise) {
      return this.hydrationPromise;
    }

    this.hydrationPromise = fetch(this.packsUrl, { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const sourceContainer = doc.querySelector('#v-pills-content [data-content]');
        if (!sourceContainer) return false;

        const adoptedById = new Map();
        // Keep existing nodes for packs already on this page where possible.
        for (const existing of this.packs) {
          adoptedById.set(existing.id, existing);
        }

        const remoteArticles = sourceContainer.querySelectorAll('article.packItem');
        for (const remoteEl of remoteArticles) {
          const id = remoteEl.dataset.pack;
          if (!id || adoptedById.has(id)) continue;
          const adopted = document.adoptNode(remoteEl);
          adoptedById.set(id, parsePackElement(adopted));
        }

        this.packs = Array.from(adoptedById.values());
        this.scope = 'all';
        this.rebuildIndexes();
        return true;
      })
      .catch(() => {
        this.hydrationPromise = null;
        return false;
      });

    return this.hydrationPromise;
  }
}
