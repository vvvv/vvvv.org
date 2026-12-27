import {
  SortStrategies,
  createSearchMatcher,
  getGroupingStrategy,
} from './strategies.js';

function appendQueryToHref(baseHref, query) {
  const trimmed = String(query ?? '').trim();
  if (!baseHref || !trimmed) return baseHref;
  const url = new URL(baseHref, window.location.origin);
  url.searchParams.set('q', trimmed);
  return `${url.pathname}${url.search}${url.hash}`;
}

function createSeparator() {
  const div = document.createElement('div');
  div.className = 'border-bottom my-2';
  return div;
}

export class SidebarView {
  constructor({ tocEl, menuSwitchEl, catalog, store, onRequestHydrate }) {
    this.tocEl = tocEl;
    this.menuSwitchEl = menuSwitchEl;
    this.catalog = catalog;
    this.store = store;
    this.onRequestHydrate = onRequestHydrate;
    this.renderedMode = catalog.scope === 'all' ? 'categories' : 'categories';

    this.bindEvents();
  }

  bindEvents() {
    this.tocEl.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-category-menu]');
      if (!link) return;

      // Allow normal browser behavior for new-tab / modifier clicks.
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      const key = link.dataset.categoryMenu;
      const isStatic = link.dataset.type === 'static';

      // Before hydration on a category page, let category links perform normal fast navigation.
      if (this.catalog.scope === 'category' && !isStatic && key !== this.store.getState().selected) {
        const query = this.store.getState().query;
        if (query) {
          link.setAttribute('href', appendQueryToHref(this.catalog.getCategoryHref(key), query));
        }
        return;
      }

      e.preventDefault();
      this.store.setState({ selected: key }, { pushUrl: true, scrollTop: true });
    });

    if (this.menuSwitchEl) {
      this.menuSwitchEl.addEventListener('click', async (e) => {
        const btn = e.target.closest('button[data-type]');
        if (!btn) return;

        const nextMode = btn.dataset.type;
        if (nextMode === this.store.getState().navMode) return;

        if (nextMode === 'owners' && this.catalog.scope === 'category') {
          await this.onRequestHydrate();
        }

        const strategy = getGroupingStrategy(nextMode);
        const groups = strategy.orderedEntries(strategy.getGroups(this.catalog));
        const fallback = groups[0]?.key || 'All';

        this.store.setState(
          { navMode: nextMode, selected: fallback },
          { pushUrl: true, scrollTop: true }
        );
      });
    }
  }

  rebuildMenu(navMode) {
    const strategy = getGroupingStrategy(navMode);
    const items = strategy.orderedEntries(strategy.getGroups(this.catalog));
    const fragment = document.createDocumentFragment();

    for (const node of items) {
      if (!node.navEl) continue;
      fragment.appendChild(node.navEl);
      if (navMode === 'categories' && node.key === 'Packs to Sponsor') {
        fragment.appendChild(createSeparator());
      }
    }

    if (this.catalog.staticNodes.size > 0) {
      fragment.appendChild(createSeparator());
      for (const staticNode of this.catalog.staticNodes.values()) {
        if (staticNode.navEl) fragment.appendChild(staticNode.navEl);
      }
    }

    this.tocEl.replaceChildren(fragment);
    this.renderedMode = navMode;
  }

  render(state, matchSummary) {
    if (this.menuSwitchEl) {
      this.menuSwitchEl.querySelectorAll('button[data-type]').forEach((btn) => {
        const active = btn.dataset.type === state.navMode;
        btn.classList.toggle('selected', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
    }

    if (this.renderedMode !== state.navMode) {
      this.rebuildMenu(state.navMode);
    }

    const queryActive = Boolean(state.query.trim());
    const strategy = getGroupingStrategy(state.navMode);
    const groups = strategy.getGroups(this.catalog);

    for (const [key, node] of groups.entries()) {
      const el = node.navEl;
      if (!el) continue;

      const isActive = key === state.selected;
      el.classList.toggle('active', isActive);
      if (isActive) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }

      if (this.catalog.scope === 'category' && state.navMode === 'categories') {
        el.setAttribute('href', appendQueryToHref(this.catalog.getCategoryHref(key), state.query));
      }

      const countSpan = el.querySelector('[data-count]');
      const matchedCount = matchSummary.groupCounts.get(key) || 0;
      const totalCount = node.allPacks().size;

      if (queryActive && this.catalog.scope === 'all') {
        if (countSpan) {
          countSpan.textContent = matchedCount;
          countSpan.hidden = matchedCount === 0;
        }
        el.classList.toggle('inactive', matchedCount === 0);
      } else {
        if (countSpan) {
          countSpan.hidden = true;
        }
        el.classList.toggle('inactive', this.catalog.scope === 'all' && totalCount === 0);
      }
    }

    for (const [key, staticNode] of this.catalog.staticNodes.entries()) {
      const el = staticNode.navEl;
      if (!el) continue;
      const isActive = key === state.selected;
      el.classList.toggle('active', isActive);
      if (isActive) {
        el.setAttribute('aria-current', 'page');
      } else {
        el.removeAttribute('aria-current');
      }
    }
  }
}

export class PackListView {
  constructor({ contentEl, staticContainerEl, catalog, store }) {
    this.contentEl = contentEl;
    this.staticContainerEl = staticContainerEl;
    this.catalog = catalog;
    this.store = store;

    this.bindEvents();
  }

  bindEvents() {
    this.contentEl.addEventListener('click', (e) => {
      const catLink = e.target.closest('a[data-category-link]');
      if (catLink) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        const key = this.catalog.resolveKey(catLink.dataset.categoryLink, 'categories');
        if (this.catalog.scope === 'all' && key) {
          e.preventDefault();
          this.store.setState(
            { navMode: 'categories', selected: key },
            { pushUrl: true, scrollTop: true }
          );
        }
        return;
      }

      const description = e.target.closest('.description');
      if (description && !e.target.closest('a')) {
        description.classList.toggle('expanded');
      }
    });
  }

  render(state, matcher) {
    const staticNode = this.catalog.staticNodes.get(state.selected);
    if (staticNode && this.staticContainerEl) {
      const staticEl = this.staticContainerEl.querySelector(`#${CSS.escape(state.selected)}`);
      if (staticEl) {
        this.contentEl.replaceChildren(staticEl.cloneNode(true));
        return { visibleCount: 0, totalInView: 0, isStatic: true };
      }
    }

    const node = this.catalog.getNode(state.selected, state.navMode);
    if (!node) {
      this.contentEl.replaceChildren();
      return { visibleCount: 0, totalInView: 0, isStatic: false };
    }

    const comparator = SortStrategies[state.sortBy] || SortStrategies.title;
    const queryLower = state.query.trim().toLowerCase();
    const parentMatches = Boolean(queryLower) && node.label.toLowerCase().includes(queryLower);
    const fragment = document.createDocumentFragment();
    const placedIds = new Set();
    const uniqueVisible = new Set();
    const uniqueTotal = node.allPacks();

    const appendPack = (parent, pack, hidden) => {
      let el = pack.el;
      if (placedIds.has(pack.id)) {
        el = pack.el.cloneNode(true);
      } else {
        placedIds.add(pack.id);
      }
      el.hidden = hidden;
      parent.appendChild(el);
    };

    const directPacks = [...node.packs].sort(comparator);
    for (const pack of directPacks) {
      const matches = parentMatches || matcher(pack);
      if (matches) uniqueVisible.add(pack.id);
      appendPack(fragment, pack, !matches);
    }

    if (node.children.size > 0) {
      const sortedChildren = Array.from(node.children.values()).sort((a, b) =>
        a.label.localeCompare(b.label)
      );

      for (const child of sortedChildren) {
        const section = document.createElement('section');
        section.id = child.slug;
        section.className = 'section';

        const h2 = document.createElement('h2');
        h2.textContent = child.label;
        section.appendChild(h2);

        const childMatches =
          parentMatches || (Boolean(queryLower) && child.label.toLowerCase().includes(queryLower));
        const childPacks = [...child.packs].sort(comparator);
        let sectionVisible = 0;

        for (const pack of childPacks) {
          const matches = childMatches || matcher(pack);
          if (matches) {
            sectionVisible++;
            uniqueVisible.add(pack.id);
          }
          appendPack(section, pack, !matches);
        }

        section.hidden = sectionVisible === 0;
        fragment.appendChild(section);
      }
    }

    this.contentEl.replaceChildren(fragment);

    return {
      visibleCount: uniqueVisible.size,
      totalInView: uniqueTotal.size,
      isStatic: false,
    };
  }
}

export class InfoBannerView {
  constructor({
    titleEl,
    titleCountEl,
    totalCountEl,
    filterCountEl,
    sortDivEl,
    sortSelectEl,
    infoEl,
    alsoFoundTemplate,
    onDemandTemplate,
    catalog,
    store,
  }) {
    this.titleEl = titleEl;
    this.titleCountEl = titleCountEl;
    this.totalCountEl = totalCountEl;
    this.filterCountEl = filterCountEl;
    this.sortDivEl = sortDivEl;
    this.sortSelectEl = sortSelectEl;
    this.infoEl = infoEl;
    this.alsoFoundTemplate = alsoFoundTemplate;
    this.onDemandTemplate = onDemandTemplate;
    this.catalog = catalog;
    this.store = store;

    this.bindEvents();
  }

  bindEvents() {
    this.infoEl.addEventListener('click', (e) => {
      const link = e.target.closest('a[data-target-key]');
      if (!link) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }
      e.preventDefault();
      this.store.setState(
        { selected: link.dataset.targetKey },
        { pushUrl: true, scrollTop: true }
      );
    });
  }

  render(state, renderResult, matchSummary) {
    const query = state.query.trim();
    const staticNode = this.catalog.staticNodes.get(state.selected);
    const activeNode = this.catalog.getNode(state.selected, state.navMode);

    if (this.totalCountEl && this.catalog.scope === 'all') {
      const span = this.totalCountEl.querySelector('span');
      if (span) span.textContent = this.catalog.getActivePackCount();
    }

    if (this.sortSelectEl && this.sortSelectEl.value !== state.sortBy) {
      this.sortSelectEl.value = state.sortBy;
    }

    if (renderResult.isStatic && staticNode) {
      if (this.titleEl) this.titleEl.textContent = staticNode.label;
      if (this.titleCountEl) this.titleCountEl.hidden = true;
      if (this.sortDivEl) this.sortDivEl.hidden = true;
      if (this.filterCountEl) this.filterCountEl.hidden = true;
      this.infoEl.replaceChildren();
      return;
    }

    if (this.sortDivEl) this.sortDivEl.hidden = false;
    if (this.titleEl) {
      this.titleEl.textContent = activeNode ? activeNode.label : state.selected;
    }
    if (this.titleCountEl) {
      this.titleCountEl.hidden = false;
      this.titleCountEl.textContent =
        renderResult.visibleCount !== renderResult.totalInView
          ? `(${renderResult.visibleCount} of ${renderResult.totalInView})`
          : `(${renderResult.totalInView})`;
    }

    if (this.filterCountEl) {
      if (query && this.catalog.scope === 'all' && matchSummary.totalMatched > 0) {
        const span = this.filterCountEl.querySelector('span');
        if (span) span.textContent = matchSummary.totalMatched;
        this.filterCountEl.hidden = false;
      } else {
        this.filterCountEl.hidden = true;
      }
    }

    this.infoEl.replaceChildren();

    if (!query) return;

    if (this.catalog.scope !== 'all') return;

    const strategy = getGroupingStrategy(state.navMode);
    const otherMatches = Array.from(matchSummary.groupCounts.entries())
      .filter(
        ([key, count]) =>
          count > 0 && key !== 'All' && key !== state.selected
      )
      .sort(([a], [b]) => a.localeCompare(b));

    if (state.selected !== 'All' && otherMatches.length > 0 && this.alsoFoundTemplate) {
      const clone = this.alsoFoundTemplate.cloneNode(true);
      clone.removeAttribute('id');
      const body = clone.querySelector('.emptyContent');
      if (body) {
        body.replaceChildren();
        const p = document.createElement('p');
        const also = renderResult.visibleCount > 0 ? ' also ' : ' ';
        const where = strategy.alsoFoundNoun(otherMatches.length);
        p.textContent = `Some packs are${also}found ${where}:`;
        body.appendChild(p);

        const ul = document.createElement('ul');
        for (const [key, count] of otherMatches) {
          const li = document.createElement('li');
          const a = document.createElement('a');
          const node = this.catalog.getNode(key, state.navMode);
          a.textContent = `${node ? node.label : key} (${count})`;
          a.href = node?.href || this.catalog.getCategoryHref(key);
          a.dataset.targetKey = key;
          li.appendChild(a);
          ul.appendChild(li);
        }
        body.appendChild(ul);
      }
      this.infoEl.appendChild(clone);
    } else if (matchSummary.totalMatched === 0 && this.onDemandTemplate) {
      if (this.titleEl) this.titleEl.textContent = 'Nothing Found';
      if (this.titleCountEl) this.titleCountEl.hidden = true;
      const clone = this.onDemandTemplate.cloneNode(true);
      clone.removeAttribute('id');
      this.infoEl.appendChild(clone);
    }
  }
}

const STATUS_LABELS = {
  loading: 'Loading...',
  sorting: 'Sorting...',
  hydrating: 'Loading all packs...',
};

export class StatusView {
  constructor({ rootEl, processingEl, sortStatusEl, menuSwitchEl, tocEl, contentEl }) {
    this.rootEl = rootEl;
    this.processingEl = processingEl;
    this.statusTextEl = processingEl?.querySelector('[data-status-text]') || null;
    this.sortStatusEl = sortStatusEl;
    this.menuSwitchEl = menuSwitchEl;
    this.tocEl = tocEl;
    this.contentEl = contentEl;
  }

  render(busyStatus) {
    if (this.rootEl) {
      if (busyStatus) {
        this.rootEl.dataset.loading = busyStatus;
      } else {
        delete this.rootEl.dataset.loading;
      }
    }

    const label = busyStatus ? STATUS_LABELS[busyStatus] || 'Loading...' : '';

    if (this.processingEl) {
      this.processingEl.hidden = !busyStatus;
      if (busyStatus && this.statusTextEl) {
        this.statusTextEl.textContent = label;
      }
    }

    if (this.sortStatusEl) {
      this.sortStatusEl.hidden = busyStatus !== 'sorting';
    }

    const isBusy = Boolean(busyStatus);
    for (const el of [this.tocEl, this.contentEl]) {
      if (!el) continue;
      if (isBusy) {
        el.setAttribute('aria-busy', 'true');
      } else {
        el.removeAttribute('aria-busy');
      }
    }

    if (this.menuSwitchEl) {
      const disableSwitch = busyStatus === 'hydrating';
      this.menuSwitchEl.querySelectorAll('button[data-type]').forEach((btn) => {
        btn.disabled = disableSwitch;
      });
    }
  }
}

export class MobileDrawerController {
  constructor({ sidebarEl, backdropEl, toggleEl, closeEl, tocEl }) {
    this.sidebarEl = sidebarEl;
    this.backdropEl = backdropEl;
    this.toggleEl = toggleEl;
    this.closeEl = closeEl;
    this.tocEl = tocEl;

    this.bindEvents();
  }

  open() {
    if (!this.sidebarEl) return;
    this.sidebarEl.classList.add('active');
    if (this.backdropEl) this.backdropEl.classList.add('active');
    if (this.toggleEl) this.toggleEl.setAttribute('aria-expanded', 'true');
    document.body.classList.add('sidebar-open');
  }

  close() {
    if (!this.sidebarEl) return;
    this.sidebarEl.classList.remove('active');
    if (this.backdropEl) this.backdropEl.classList.remove('active');
    if (this.toggleEl) this.toggleEl.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('sidebar-open');
  }

  bindEvents() {
    if (this.toggleEl) {
      this.toggleEl.addEventListener('click', () => {
        if (this.sidebarEl?.classList.contains('active')) {
          this.close();
        } else {
          this.open();
        }
      });
    }

    for (const el of [this.closeEl, this.backdropEl, this.tocEl]) {
      if (el) {
        el.addEventListener('click', () => this.close());
      }
    }
  }
}

export function computeMatchSummary(catalog, navMode, query) {
  const strategy = getGroupingStrategy(navMode);
  const groups = strategy.getGroups(catalog);
  const trimmed = query.trim().toLowerCase();
  const matcher = createSearchMatcher(trimmed);
  const groupCounts = new Map();
  const totalMatchedIds = new Set();

  for (const [key, node] of groups.entries()) {
    const labelMatches = Boolean(trimmed) && node.label.toLowerCase().includes(trimmed);
    const matches = node.matchingPacks(matcher, labelMatches);
    groupCounts.set(key, matches.size);
    if (key !== 'Deprecated') {
      for (const pack of matches) totalMatchedIds.add(pack.id);
    }
  }

  return {
    matcher,
    groupCounts,
    totalMatched: totalMatchedIds.size,
  };
}
