import { Catalog } from './packs/catalog.js';
import { CatalogStore } from './packs/store.js';
import { UrlStateAdapter, readInitialState } from './packs/urlAdapter.js';
import {
  InfoBannerView,
  MobileDrawerController,
  PackListView,
  SidebarView,
  StatusView,
  computeMatchSummary,
} from './packs/views.js';

function initPacksBrowser() {
  const root = document.getElementById('packsContent');
  if (!root) return;

  const tocEl = document.getElementById('toc');
  const contentPane = document.getElementById('v-pills-content');
  const contentEl = contentPane?.querySelector('[data-content]');
  const infoEl = contentPane?.querySelector('[data-info]');
  const filterInput = document.getElementById('filter');
  const clearBtn = document.getElementById('clearBtn');
  const sortSelect = document.getElementById('sort');
  const staticContainerEl = document.getElementById('staticContent');
  const ownerTemplate = staticContainerEl?.querySelector('[data-owner-template]');

  if (!tocEl || !contentEl || !infoEl) return;

  const menuSwitchEl = document.getElementById('menuSwitch');
  const statusView = new StatusView({
    rootEl: root,
    processingEl: document.getElementById('packsProcessing'),
    sortStatusEl: document.getElementById('sortStatus'),
    menuSwitchEl,
    tocEl,
    contentEl,
  });
  statusView.render('sorting');

  const catalog = new Catalog({
    mode: root.dataset.packsMode || 'packs',
    scope: root.dataset.catalogScope || 'all',
    initialCategory: root.dataset.initialCategory || 'All',
    packsUrl: root.dataset.packsUrl || '/packs/',
    tocEl,
    contentEl,
    ownerTemplate,
  });

  const initialState = readInitialState(catalog);
  const store = new CatalogStore(initialState);
  const urlAdapter = new UrlStateAdapter(catalog, store);

  let hydrating = false;
  const ensureHydrated = async () => {
    if (catalog.scope === 'all' || hydrating) return;
    hydrating = true;
    store.setState({ busyStatus: 'hydrating' }, { statusOnly: true });
    const ok = await catalog.hydrateFromFullPage();
    hydrating = false;
    store.setState(
      {
        hydrated: ok && catalog.scope === 'all',
        busyStatus: null,
      },
      { force: true }
    );
  };

  const sidebarView = new SidebarView({
    tocEl,
    menuSwitchEl,
    catalog,
    store,
    onRequestHydrate: ensureHydrated,
  });

  const packListView = new PackListView({
    contentEl,
    staticContainerEl,
    catalog,
    store,
  });

  const infoBannerView = new InfoBannerView({
    titleEl: document.getElementById('categoryTitle'),
    titleCountEl: document.getElementById('categoryCount'),
    totalCountEl: document.getElementById('totalCount'),
    filterCountEl: document.getElementById('filterCount'),
    sortDivEl: document.getElementById('sortDiv'),
    sortSelectEl: sortSelect,
    infoEl,
    alsoFoundTemplate: document.getElementById('alsoFound'),
    onDemandTemplate: document.getElementById('staticOnDemand'),
    catalog,
    store,
  });

  new MobileDrawerController({
    sidebarEl: document.getElementById('sidebar'),
    backdropEl: document.getElementById('sidebar-backdrop'),
    toggleEl: document.getElementById('menuToggle'),
    closeEl: document.getElementById('menuClose'),
    tocEl,
  });

  if (filterInput && initialState.query) {
    filterInput.value = initialState.query;
  }

  let escCount = 0;

  const render = (state, meta = {}) => {
    statusView.render(state.busyStatus);
    if (meta.statusOnly) return;

    const matchSummary = computeMatchSummary(catalog, state.navMode, state.query);
    sidebarView.render(state, matchSummary);
    const result = packListView.render(state, matchSummary.matcher);
    infoBannerView.render(state, result, matchSummary);

    if (meta.source !== 'popstate') {
      urlAdapter.sync(state, {
        push: Boolean(meta.pushUrl),
        preserveHash: Boolean(meta.preserveHash),
      });
    }

    if (meta.scrollTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  store.addEventListener('change', (e) => {
    render(e.detail.state, e.detail.meta);
  });

  if (sortSelect) {
    sortSelect.addEventListener('change', () => {
      escCount = 0;
      const nextSort = sortSelect.value;
      store.setState({ busyStatus: 'sorting' }, { statusOnly: true });
      window.requestAnimationFrame(() => {
        store.setState({ sortBy: nextSort, sortLocked: true, busyStatus: null });
      });
    });
  }

  if (filterInput) {
    filterInput.addEventListener('focus', () => {
      if (catalog.scope === 'category') {
        ensureHydrated();
      }
    });

    filterInput.addEventListener('input', () => {
      escCount = 0;
      const query = filterInput.value;
      if (catalog.scope === 'category' && query.trim()) {
        ensureHydrated();
      }
      const patch = { query };
      if (query.trim() && catalog.staticNodes.has(store.getState().selected)) {
        patch.selected = 'All';
      }
      store.setState(patch);
    });
  }

  if (clearBtn && filterInput) {
    clearBtn.addEventListener('click', () => {
      escCount = 0;
      filterInput.value = '';
      filterInput.focus();
      const patch = { query: '' };
      if (catalog.staticNodes.has(store.getState().selected)) {
        patch.selected = 'All';
      }
      store.setState(patch);
    });
  }

  document.addEventListener('keydown', (e) => {
    const keyLow = e.key.toLowerCase();
    const targetTag = e.target?.tagName?.toLowerCase();
    const inEditable =
      targetTag === 'input' || targetTag === 'textarea' || e.target?.isContentEditable;

    if ((e.ctrlKey || e.metaKey) && keyLow === 'k') {
      if (!filterInput) return;
      e.preventDefault();
      escCount = 0;
      filterInput.focus();
      filterInput.select();
      return;
    }

    if (e.key === '/' && !inEditable && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (!filterInput) return;
      e.preventDefault();
      escCount = 0;
      filterInput.focus();
      return;
    }

    if (e.key === 'Escape' && filterInput) {
      if (escCount === 0 && (filterInput.value || document.activeElement === filterInput)) {
        escCount = 1;
        filterInput.value = '';
        store.setState({ query: '' });
      } else {
        escCount = 0;
        if (store.getState().selected !== 'All' || store.getState().navMode !== 'categories') {
          if (catalog.scope === 'all') {
            store.setState(
              { navMode: 'categories', selected: 'All', query: '' },
              { pushUrl: true, scrollTop: true }
            );
          } else {
            window.location.href = '/packs/';
          }
        }
      }
    } else if (e.key !== 'Escape') {
      escCount = 0;
    }
  });

  // Initial render (preserving any #hash anchor so deep links keep working).
  render(store.getState(), { preserveHash: true });
  urlAdapter.start();

  // If landing on a category page with an active ?q= or ?o=, hydrate immediately.
  if (
    catalog.scope === 'category' &&
    (initialState.query || initialState.navMode === 'owners')
  ) {
    ensureHydrated();
  } else {
    window.requestAnimationFrame(() => {
      if (store.getState().busyStatus === 'sorting') {
        store.setState({ busyStatus: null }, { statusOnly: true });
      }
    });
  }

  if (initialState.initialHash) {
    const hashId = decodeURIComponent(initialState.initialHash.slice(1));
    const target = document.getElementById(hashId);
    if (target) {
      target.scrollIntoView({ behavior: 'auto' });
    }
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPacksBrowser);
} else {
  initPacksBrowser();
}
