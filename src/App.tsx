import { useEffect } from 'react';
import { book } from './book/pages';
import { validateBook } from './book/validate';
import { BookmarkRibbon } from './components/BookmarkRibbon';
import { Cover } from './components/Cover';
import { EndingPage } from './components/EndingPage';
import { StoryPage } from './components/StoryPage';
import { useBook } from './state/useBook';

export default function App() {
  const { state, turnTo, startOver, jumpTo } = useBook();

  // Dev-only graph validation: catches dead ends and broken targets early.
  useEffect(() => {
    if (import.meta.env.DEV) {
      const result = validateBook(book);
      if (!result.ok) {
        console.error('Invalid book graph:\n' + result.errors.join('\n'));
      }
    }
  }, []);

  // A fresh visit to the cover shouldn't show a stale bookmark ribbon.
  const showCover = state.currentPage === 0;
  const page = showCover ? undefined : book[state.currentPage];

  return (
    <div className="app-shell">
      <main className="book" key={showCover ? 'cover' : state.currentPage}>
        {showCover || !page ? (
          <Cover onOpen={() => turnTo(1)} />
        ) : page.isEnding ? (
          <EndingPage page={page} onStartOver={startOver} />
        ) : (
          <StoryPage page={page} onChoose={turnTo} />
        )}
      </main>
      {!showCover && (
        <BookmarkRibbon history={state.history} onJump={jumpTo} />
      )}
    </div>
  );
}
