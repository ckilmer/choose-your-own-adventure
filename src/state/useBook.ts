import { useCallback, useEffect, useState } from 'react';
import { book, type PageId } from '../book/pages';

export const STORAGE_KEY = 'cyoa_v1';

export type State = {
  currentPage: PageId; // 0 = cover
  history: PageId[];
  visited: PageId[];
};

const initialState: State = {
  currentPage: 0,
  history: [],
  visited: [],
};

function isPageId(value: unknown): value is PageId {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

function loadState(): State {
  if (typeof window === 'undefined') return initialState;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return initialState;

    const parsed = JSON.parse(raw) as Partial<State>;
    const history = Array.isArray(parsed.history)
      ? parsed.history.filter((id) => isPageId(id) && id in book)
      : [];
    const visited = Array.isArray(parsed.visited)
      ? parsed.visited.filter((id) => isPageId(id) && id in book)
      : [];

    let currentPage =
      typeof parsed.currentPage === 'number' && isPageId(parsed.currentPage)
        ? parsed.currentPage
        : 0;

    // Content may have changed since this state was saved: if the current page
    // no longer exists (and we're not on the cover), reset to page 1.
    if (currentPage !== 0 && !(currentPage in book)) {
      currentPage = 1;
    }

    if (currentPage === 0) {
      return initialState;
    }

    if (!visited.includes(currentPage)) {
      visited.push(currentPage);
    }

    return { currentPage, history, visited };
  } catch {
    return initialState;
  }
}

export function useBook() {
  const [state, setState] = useState<State>(loadState);

  // Save on every page turn.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage can be unavailable (private mode, quota); the book still plays.
    }
  }, [state]);

  const turnTo = useCallback((target: PageId) => {
    if (!(target in book)) return;
    setState((prev) => ({
      currentPage: target,
      history:
        prev.currentPage === 0 || prev.currentPage === target
          ? prev.history
          : [...prev.history, prev.currentPage],
      visited: prev.visited.includes(target) ? prev.visited : [...prev.visited, target],
    }));
  }, []);

  const startOver = useCallback(() => {
    setState(initialState);
  }, []);

  const jumpTo = useCallback((target: PageId) => {
    if (!(target in book)) return;
    setState((prev) => {
      const index = prev.history.lastIndexOf(target);
      const history = index >= 0 ? prev.history.slice(0, index) : prev.history;
      return {
        currentPage: target,
        history,
        visited: prev.visited.includes(target) ? prev.visited : [...prev.visited, target],
      };
    });
  }, []);

  return { state, turnTo, startOver, jumpTo };
}
