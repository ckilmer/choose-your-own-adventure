import { useState } from 'react';
import type { PageId } from '../book/pages';

type Props = {
  history: PageId[];
  onJump: (target: PageId) => void;
};

export function BookmarkRibbon({ history, onJump }: Props) {
  const [open, setOpen] = useState(false);

  if (history.length === 0) return null;

  const previousPages = [...history].reverse();

  return (
    <>
      <button
        type="button"
        className="ribbon-button"
        aria-label="Open bookmark to revisit a previous page"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        Bookmark
      </button>

      {open && (
        <div className="ribbon-backdrop" onClick={() => setOpen(false)}>
          <div
            className="ribbon-panel"
            role="dialog"
            aria-label="Previous pages"
            onClick={(event) => event.stopPropagation()}
          >
            <p className="ribbon-title">Your bookmark</p>
            <p className="ribbon-hint">Jump back to a page you already turned past.</p>
            <ul className="ribbon-list">
              {previousPages.map((pageId, index) => (
                <li key={`${pageId}-${index}`}>
                  <button
                    type="button"
                    className="ribbon-page"
                    onClick={() => {
                      onJump(pageId);
                      setOpen(false);
                    }}
                  >
                    Page {pageId}
                  </button>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="book-button book-button-quiet"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
