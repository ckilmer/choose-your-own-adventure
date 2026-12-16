import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import HTMLFlipBook from 'react-pageflip';
import type { Choice, PageId } from './stories/types';
import { BookmarkRibbon } from './components/BookmarkRibbon';
import { FlipPage } from './components/FlipPage';
import { BookViewContext } from './state/bookView';
import { useBook } from './state/useBook';
import { resolveStoryFromLocation } from './stories';
import { validateStory } from './stories/validate';

type PageFlipApi = {
  flip: (page: number, corner?: 'top' | 'bottom') => void;
  getCurrentPageIndex: () => number;
};

type FlipBookHandle = {
  pageFlip: () => PageFlipApi;
};

type PageCollectionLike = {
  getPages: () => unknown[];
  getCurrentPageIndex: () => number;
  show: (page?: number) => void;
};

type PageFlipInternals = PageFlipApi & {
  setting?: { width: number; height: number };
  update?: () => void;
  flipNext?: (corner?: 'top' | 'bottom') => void;
  getOrientation?: () => string;
  getState?: () => string;
  getPageCollection?: () => PageCollectionLike;
};

const BOOK_MAX_WIDTH = 560;
const DESKTOP_GUTTER = 56;

function readBookSize() {
  if (typeof window === 'undefined') return { width: BOOK_MAX_WIDTH, height: 760 };
  const desktop = window.innerWidth >= 700;
  const viewportWidth = document.documentElement.clientWidth || window.innerWidth;
  return {
    width: Math.min(viewportWidth, BOOK_MAX_WIDTH),
    height: Math.max(420, window.innerHeight - (desktop ? DESKTOP_GUTTER : 0)),
  };
}

export default function App() {
  const story = useMemo(
    () => resolveStoryFromLocation(window.location.search),
    [],
  );
  const { state, turnTo, startOver, jumpTo } = useBook(story);

  // Dev-only graph validation: catches dead ends and broken targets early.
  useEffect(() => {
    if (import.meta.env.DEV) {
      const result = validateStory(story);
      if (!result.ok) {
        console.error(`Invalid story "${story.id}":\n` + result.errors.join('\n'));
      }
    }
  }, [story]);

  const [bookSize] = useState(readBookSize);

  // Page 0 is the cover; every page id in the book gets its own leaf so the
  // flipbook can render and animate every page in the story.
  const pageIds = useMemo<PageId[]>(
    () => [
      0,
      ...Object.keys(story.book)
        .map(Number)
        .sort((a, b) => a - b),
    ],
    [story],
  );

  const indexByPageId = useMemo(() => {
    const map = new Map<PageId, number>();
    pageIds.forEach((pageId, index) => map.set(pageId, index));
    return map;
  }, [pageIds]);

  const currentIndex = indexByPageId.get(state.currentPage) ?? 0;
  const initialIndexRef = useRef(currentIndex);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const flipBookRef = useRef<FlipBookHandle | null>(null);
  const displayedIndexRef = useRef(currentIndex);
  const currentPageIdRef = useRef(state.currentPage);
  currentPageIdRef.current = state.currentPage;
  const currentWidthRef = useRef(bookSize.width);
  const viewportHeightRef = useRef(bookSize.height);
  const contentHeightsRef = useRef(new Map<PageId, number>());
  const appliedSizeRef = useRef<{ width: number; height: number } | null>(null);
  const pendingTargetIndexRef = useRef<number | null>(null);

  const applyBookHeight = useCallback((width: number, height: number) => {
    currentWidthRef.current = width;
    const prev = appliedSizeRef.current;
    if (prev && prev.width === width && prev.height === height) return;
    appliedSizeRef.current = { width, height };

    const wrapper = document.querySelector<HTMLElement>('.book-flip .stf__wrapper');
    if (wrapper) wrapper.style.paddingBottom = `${(height / width) * 100}%`;
    const api = flipBookRef.current?.pageFlip() as PageFlipInternals | undefined;
    if (api?.setting && api.update) {
      api.setting.width = width;
      api.setting.height = height;
      api.update();
    }
  }, []);

  const heightForPage = useCallback((pageId: PageId) => {
    return Math.max(
      420,
      viewportHeightRef.current,
      contentHeightsRef.current.get(pageId) ?? 0,
    );
  }, []);

  const measureContentHeights = useCallback((width: number) => {
    const heights = new Map<PageId, number>();
    const items = document.querySelectorAll<HTMLElement>('.book-flip .stf__item');
    const restores: Array<() => void> = [];

    items.forEach((item) => {
      const pageId = Number(item.dataset.pageId);
      const scroll = item.querySelector<HTMLElement>('.flip-page-scroll');
      if (!Number.isInteger(pageId) || !scroll) return;
      const prevItemStyle = item.getAttribute('style');
      const prevScrollStyle = scroll.getAttribute('style');
      restores.push(() => {
        if (prevItemStyle === null) item.removeAttribute('style');
        else item.setAttribute('style', prevItemStyle);
        if (prevScrollStyle === null) scroll.removeAttribute('style');
        else scroll.setAttribute('style', prevScrollStyle);
      });

      item.style.display = 'block';
      item.style.position = 'absolute';
      item.style.visibility = 'hidden';
      item.style.width = `${width}px`;
      item.style.height = 'auto';
      scroll.style.height = 'auto';
      heights.set(pageId, scroll.scrollHeight);
    });

    while (restores.length) restores.pop()?.();
    return heights;
  }, []);

  // Measure how tall every page needs to be, then size the flipbook to the
  // current page (at least the available viewport height). Pages have no inner
  // scroll; when a page is taller than the viewport, the window scrolls instead.
  useEffect(() => {
    const syncBookSize = () => {
      const stage = stageRef.current;
      if (!stage) return;
      const shell = stage.parentElement;
      const shellStyle = shell ? getComputedStyle(shell) : null;
      const verticalPadding = shellStyle
        ? parseFloat(shellStyle.paddingTop) + parseFloat(shellStyle.paddingBottom)
        : 0;
      const width = Math.max(280, Math.min(stage.clientWidth, BOOK_MAX_WIDTH));
      const viewportHeight = Math.max(420, Math.floor(window.innerHeight - verticalPadding));
      const heights = measureContentHeights(width);

      if (heights.size > 0) contentHeightsRef.current = heights;
      viewportHeightRef.current = viewportHeight;
      applyBookHeight(width, heightForPage(currentPageIdRef.current));
    };

    let retryTimer = 0;
    const syncWhenReady = (remaining = 12) => {
      syncBookSize();
      if (!document.querySelector('.book-flip .stf__item') && remaining > 0) {
        retryTimer = window.setTimeout(() => syncWhenReady(remaining - 1), 40);
      }
    };

    syncWhenReady();
    window.addEventListener('resize', syncBookSize);
    document.fonts?.ready.then(() => syncBookSize()).catch(() => {});
    return () => {
      window.clearTimeout(retryTimer);
      window.removeEventListener('resize', syncBookSize);
    };
  }, [applyBookHeight, heightForPage, measureContentHeights]);

  // The page children stay referentially stable (live selections/active page
  // arrive through context), so react-pageflip doesn't rebuild its page DOM on
  // every navigation. That keeps the flip animation steady and lets us start
  // it immediately after the state change has committed.
  useEffect(() => {
    const target = currentIndex;
    if (displayedIndexRef.current === target) return;
    displayedIndexRef.current = target;

    let timer = 0;
    const startFlip = () => {
      const api = flipBookRef.current?.pageFlip() as PageFlipInternals | undefined;
      if (!api) return;
      if (api.getState?.() === 'flipping') {
        timer = window.setTimeout(startFlip, 40);
        return;
      }

      const heights = measureContentHeights(currentWidthRef.current);
      if (heights.size > 0) contentHeightsRef.current = heights;
      if (api.getCurrentPageIndex() === target) return;

      pendingTargetIndexRef.current = target;
      const collection = api.getPageCollection?.();
      const pages = collection?.getPages();

      if (
        collection &&
        pages &&
        api.flipNext &&
        api.getOrientation?.() === 'portrait' &&
        api.getCurrentPageIndex() < pages.length - 1
      ) {
        // Always flip the current page away over the target page. StPageFlip's
        // flip(target) assumes target is adjacent in book order, so for jumps
        // we temporarily put the target page into the next slot; the flip
        // controller grabs that page reference synchronously.
        const from = collection.getCurrentPageIndex();
        const swapIndex = from + 1;
        const displaced = pages[swapIndex];
        if (target !== swapIndex) pages[swapIndex] = pages[target];
        api.flipNext('bottom');
        if (target !== swapIndex) pages[swapIndex] = displaced;
      } else {
        api.flip(target, 'bottom');
      }
    };

    timer = window.setTimeout(startFlip, 0);
    return () => window.clearTimeout(timer);
  }, [currentIndex, measureContentHeights]);

  const handleFlip = useCallback(
    (event: { data: number }) => {
      const api = flipBookRef.current?.pageFlip() as PageFlipInternals | undefined;
      const pending = pendingTargetIndexRef.current;
      if (pending !== null && event.data !== pending) {
        // The temporary forward flip landed on the next-slot page; move the
        // book's internal spread onto the real target before the frame draws.
        pendingTargetIndexRef.current = null;
        api?.getPageCollection?.().show(pending);
        return;
      }
      pendingTargetIndexRef.current = null;

      const pageId = pageIds[event.data];
      if (pageId === undefined) return;
      // Defer until StPageFlip has finished cleaning up the flip, so updating
      // the book size doesn't re-enter its render loop.
      window.setTimeout(() => {
        applyBookHeight(currentWidthRef.current, heightForPage(pageId));
      }, 0);
    },
    [pageIds, applyBookHeight, heightForPage],
  );

  const handleOpen = useCallback(() => turnTo(1), [turnTo]);

  const handleChoose = useCallback(
    (choice: Choice) => turnTo(choice.target, choice.answer),
    [turnTo],
  );

  const handleTurnTo = useCallback(
    (target: number) => turnTo(target),
    [turnTo],
  );

  const bookView = useMemo(
    () => ({ activePageId: state.currentPage, selections: state.selections }),
    [state.currentPage, state.selections],
  );

  const flipPages = useMemo(
    () =>
      pageIds.map((pageId) => (
        <FlipPage
          key={pageId}
          pageId={pageId}
          story={story}
          onOpen={handleOpen}
          onChoose={handleChoose}
          onStartOver={startOver}
          onTurnTo={handleTurnTo}
        />
      )),
    [pageIds, story, handleOpen, handleChoose, startOver, handleTurnTo],
  );

  return (
    <div className="app-shell">
      <div className="book-stage" ref={stageRef}>
        <BookViewContext.Provider value={bookView}>
          <HTMLFlipBook
            ref={flipBookRef}
            className="book-flip"
            style={{}}
            width={bookSize.width}
            height={bookSize.height}
            size="stretch"
            minWidth={340}
            maxWidth={BOOK_MAX_WIDTH}
            minHeight={420}
            maxHeight={2000}
            drawShadow
            flippingTime={700}
            usePortrait
            startZIndex={0}
            autoSize
            maxShadowOpacity={0.5}
            showCover
            mobileScrollSupport
            clickEventForward
            useMouseEvents={false}
            swipeDistance={30}
            showPageCorners={false}
            disableFlipByClick={false}
            startPage={initialIndexRef.current}
            onFlip={handleFlip}
          >
            {flipPages}
          </HTMLFlipBook>
        </BookViewContext.Provider>
      </div>
      {state.currentPage !== 0 && (
        <BookmarkRibbon history={state.history} onJump={jumpTo} />
      )}
    </div>
  );
}
