export class CatalogStore extends EventTarget {
  constructor(initialState) {
    super();
    this.state = { ...initialState };
  }

  getState() {
    return this.state;
  }

  setState(patch, meta = {}) {
    const prevState = this.state;
    const nextState = { ...prevState, ...patch };

    // Auto-select sensible default sort when switching tabs unless user chose one.
    if (
      patch.selected !== undefined &&
      patch.selected !== prevState.selected &&
      patch.sortBy === undefined &&
      !nextState.sortLocked
    ) {
      nextState.sortBy = nextState.selected === 'All' ? 'newest' : 'title';
    }

    const changed = Object.keys(nextState).some(
      (key) => nextState[key] !== prevState[key]
    );
    if (!changed && !meta.force) return;

    this.state = nextState;
    this.dispatchEvent(
      new CustomEvent('change', {
        detail: { state: nextState, prevState, meta },
      })
    );
  }
}
