import { useCallback, useEffect, useState } from 'react';
import type { AnswerTag, PageId, Selection, Story } from '../stories/types';

export const STORAGE_KEY = 'cyoa_v1';

export function storageKeyFor(storyId: string): string {
  return `${STORAGE_KEY}:${storyId}`;
}

export type State = {
  currentPage: PageId; // 0 = cover
  history: PageId[];
  visited: PageId[];
  selections: Selection[];
};

function emptyState(): State {
  return { currentPage: 0, history: [], visited: [], selections: [] };
}

function restartState(story: Story): State {
  const target = story.restartPage ?? 0;
  if (target === 0 || !(target in story.book)) return emptyState();
  return { currentPage: target, history: [], visited: [target], selections: [] };
}

function isPageId(value: unknown): value is PageId {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

function loadState(story: Story): State {
  if (typeof window === 'undefined') return emptyState();

  try {
    const raw = window.localStorage.getItem(storageKeyFor(story.id));
    if (!raw) return emptyState();

    const parsed = JSON.parse(raw) as Partial<State>;
    const history = Array.isArray(parsed.history)
      ? parsed.history.filter((id) => isPageId(id) && id in story.book)
      : [];
    const visited = Array.isArray(parsed.visited)
      ? parsed.visited.filter((id) => isPageId(id) && id in story.book)
      : [];
    const selections = Array.isArray(parsed.selections)
      ? parsed.selections.filter(
          (item): item is Selection =>
            !!item &&
            isPageId(item.sourcePage) &&
            item.sourcePage in story.book &&
            typeof item.key === 'string' &&
            typeof item.label === 'string' &&
            typeof item.value === 'string',
        )
      : [];

    let currentPage =
      typeof parsed.currentPage === 'number' && isPageId(parsed.currentPage)
        ? parsed.currentPage
        : 0;

    // Content may have changed since this state was saved: if the current page
    // no longer exists (and we're not on the cover), reset to page 1.
    if (currentPage !== 0 && !(currentPage in story.book)) {
      currentPage = 1;
    }

    if (currentPage === 0) {
      return emptyState();
    }

    if (!visited.includes(currentPage)) {
      visited.push(currentPage);
    }

    return { currentPage, history, visited, selections };
  } catch {
    return emptyState();
  }
}

export function useBook(story: Story) {
  const [state, setState] = useState<State>(() => loadState(story));

  // Save on every page turn, namespaced per story.
  useEffect(() => {
    try {
      window.localStorage.setItem(storageKeyFor(story.id), JSON.stringify(state));
    } catch {
      // localStorage can be unavailable (private mode, quota); the book still plays.
    }
  }, [state, story.id]);

  const turnTo = useCallback(
    (target: PageId, answer?: AnswerTag) => {
      if (!(target in story.book)) return;
      setState((prev) => {
        if (prev.currentPage === target) return prev;

        const history =
          prev.currentPage === 0 || prev.currentPage === target
            ? prev.history
            : [...prev.history, prev.currentPage];

        let selections = prev.selections;
        if (answer) {
          selections = [
            ...prev.selections.filter((item) => item.key !== answer.key),
            { sourcePage: prev.currentPage, ...answer },
          ];
        }

        return {
          currentPage: target,
          history,
          visited: prev.visited.includes(target) ? prev.visited : [...prev.visited, target],
          selections,
        };
      });
    },
    [story],
  );

  const startOver = useCallback(() => {
    setState(restartState(story));
  }, [story]);

  const jumpTo = useCallback(
    (target: PageId) => {
      if (target === 0) {
        setState(emptyState());
        return;
      }
      if (!(target in story.book)) return;
      setState((prev) => {
        const index = prev.history.lastIndexOf(target);
        const history = index >= 0 ? prev.history.slice(0, index) : prev.history;
        const keptSources = new Set(history);
        return {
          currentPage: target,
          history,
          visited: prev.visited.includes(target) ? prev.visited : [...prev.visited, target],
          selections: prev.selections.filter((item) => keptSources.has(item.sourcePage)),
        };
      });
    },
    [story],
  );

  return { state, turnTo, startOver, jumpTo };
}
