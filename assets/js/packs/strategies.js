export const SortStrategies = {
  title: (a, b) => a.sortKey.localeCompare(b.sortKey),
  newest: (a, b) => b.firstPublished - a.firstPublished,
  updated: (a, b) => b.lastPublished - a.lastPublished,
  download: (a, b) => b.downloads - a.downloads,
};

export function isValidSort(value) {
  return Object.prototype.hasOwnProperty.call(SortStrategies, value);
}

export function slugify(text) {
  return String(text ?? '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function tokenizeSearchText(rawText, categories = []) {
  const tokens = new Set();

  for (const path of categories) {
    for (const part of path) {
      if (!part) continue;
      for (const word of String(part).toLowerCase().split(/[\s,.;!?[\]"'()]+/)) {
        if (word) tokens.add(word);
      }
    }
  }

  const normalized = String(rawText ?? '').toLowerCase();
  for (const word of normalized.split(/[\s,.;!?[\]"'()]+/)) {
    if (word) tokens.add(word);
  }

  return Array.from(tokens);
}

export function createSearchMatcher(query) {
  const normalized = String(query ?? '').trim().toLowerCase();
  if (!normalized) {
    return () => true;
  }

  const terms = normalized.split(/\s+/).filter(Boolean);
  return (pack) =>
    terms.every(
      (term) =>
        pack.idLower.includes(term) ||
        pack.searchTokens.some((token) => token.startsWith(term))
    );
}

export const CategoryGroupingStrategy = {
  id: 'categories',
  paramKey: 'c',
  alsoFoundNoun(count) {
    return count > 1 ? 'in these categories' : 'in this category';
  },
  orderedEntries(groupMap) {
    return Array.from(groupMap.values()).sort((a, b) => a.index - b.index);
  },
  getGroups(catalog) {
    return catalog.categoryGroups;
  },
};

export const OwnerGroupingStrategy = {
  id: 'owners',
  paramKey: 'o',
  alsoFoundNoun(count) {
    return count > 1 ? 'by these owners' : 'by this owner';
  },
  orderedEntries(groupMap) {
    return Array.from(groupMap.values()).sort((a, b) =>
      a.label.localeCompare(b.label)
    );
  },
  getGroups(catalog) {
    return catalog.ownerGroups;
  },
};

export function getGroupingStrategy(navMode) {
  return navMode === 'owners'
    ? OwnerGroupingStrategy
    : CategoryGroupingStrategy;
}
