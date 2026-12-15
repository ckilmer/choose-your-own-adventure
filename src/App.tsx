import { useEffect, useMemo } from 'react';
import { BookmarkRibbon } from './components/BookmarkRibbon';
import { Cover } from './components/Cover';
import { EndingPage } from './components/EndingPage';
import { EpiloguePage } from './components/EpiloguePage';
import { StoryPage } from './components/StoryPage';
import { useBook } from './state/useBook';
import { resolveStoryFromLocation } from './stories';
import { resolvePage } from './stories/resolve';
import { validateStory } from './stories/validate';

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

  // A fresh visit to the cover shouldn't show a stale bookmark ribbon.
  const showCover = state.currentPage === 0;
  const page = showCover ? undefined : resolvePage(story.book, state.currentPage);

  return (
    <div className="app-shell">
      <main
        className={showCover ? 'book book-cover' : 'book'}
        key={showCover ? `cover-${story.id}` : state.currentPage}
      >
        {showCover || !page ? (
          <Cover story={story} onOpen={() => turnTo(1)} />
        ) : page.isEpilogue ? (
          <EpiloguePage page={page} pageId={state.currentPage} onStartOver={startOver} />
        ) : page.isEnding ? (
          <EndingPage
            page={page}
            pageId={state.currentPage}
            story={story}
            selections={state.selections}
            onStartOver={startOver}
            onTurnTo={turnTo}
          />
        ) : (
          <StoryPage
            page={page}
            pageId={state.currentPage}
            selections={state.selections}
            onChoose={(choice) => turnTo(choice.target, choice.answer)}
          />
        )}
      </main>
      {!showCover && (
        <BookmarkRibbon history={state.history} onJump={jumpTo} />
      )}
    </div>
  );
}
