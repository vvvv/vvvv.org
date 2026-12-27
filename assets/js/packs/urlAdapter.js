import { isValidSort } from './strategies.js';

export function readInitialState(catalog) {
  const params = new URLSearchParams(window.location.search);
  const query = (params.get('q') || '').trim();
  const rawSort = params.get('sort') || '';
  const ownerParam = params.get('o');
  const categoryParam = params.get('c');

  let navMode = 'categories';
  let selected = catalog.initialCategory || 'All';

  if (ownerParam) {
    const resolvedOwner = catalog.resolveKey(ownerParam, 'owners');
    if (resolvedOwner || catalog.scope === 'category') {
      navMode = 'owners';
      selected = resolvedOwner || ownerParam;
    }
  } else if (categoryParam) {
    const resolvedCategory = catalog.resolveKey(categoryParam, 'categories');
    if (resolvedCategory) {
      selected = resolvedCategory;
    }
  }

  const sortLocked = isValidSort(rawSort);
  const sortBy = sortLocked
    ? rawSort
    : selected === 'All'
      ? 'newest'
      : 'title';

  return {
    navMode,
    selected,
    query,
    sortBy,
    sortLocked,
    hydrated: catalog.scope === 'all',
    busyStatus: 'sorting',
    initialHash: window.location.hash || '',
  };
}

export function buildUrlForState(state, catalog) {
  const params = new URLSearchParams();
  const query = state.query.trim();
  let pathname;

  if (catalog.mode === 'extensions') {
    pathname = '/extensions/';
    if (state.navMode === 'owners' && state.selected) {
      params.set('o', state.selected);
    } else if (state.selected && state.selected !== 'All') {
      params.set('c', state.selected);
    }
  } else if (state.navMode === 'owners') {
    pathname = '/packs/';
    if (state.selected) {
      params.set('o', state.selected);
    }
  } else {
    pathname = catalog.getCategoryHref(state.selected);
    const qIdx = pathname.indexOf('?');
    if (qIdx !== -1) {
      const staticParams = new URLSearchParams(pathname.slice(qIdx + 1));
      pathname = pathname.slice(0, qIdx);
      for (const [k, v] of staticParams.entries()) {
        params.set(k, v);
      }
    }
  }

  if (query) {
    params.set('q', query);
  }

  if (state.sortLocked && state.sortBy) {
    params.set('sort', state.sortBy);
  }

  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}

export class UrlStateAdapter {
  constructor(catalog, store) {
    this.catalog = catalog;
    this.store = store;
    this.onPopState = this.onPopState.bind(this);
  }

  start() {
    window.addEventListener('popstate', this.onPopState);
  }

  sync(state, { push = false, preserveHash = false } = {}) {
    const nextPathAndQuery = buildUrlForState(state, this.catalog);
    const hash = preserveHash ? window.location.hash : '';
    const nextUrl = `${nextPathAndQuery}${hash}`;
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (nextUrl === currentUrl) return;

    if (push) {
      window.history.pushState(null, '', nextUrl);
    } else {
      window.history.replaceState(null, '', nextUrl);
    }
  }

  onPopState() {
    const next = readInitialState(this.catalog);
    if (
      this.catalog.scope === 'category' &&
      next.navMode === 'categories' &&
      next.selected !== this.catalog.initialCategory &&
      !this.catalog.staticNodes.has(next.selected)
    ) {
      window.location.reload();
      return;
    }

    this.store.setState(
      {
        navMode: next.navMode,
        selected: next.selected,
        query: next.query,
        sortBy: next.sortBy,
        sortLocked: next.sortLocked,
      },
      { source: 'popstate' }
    );
  }
}
