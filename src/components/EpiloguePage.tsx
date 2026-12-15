import type { Page, PageId } from '../stories/types';
import { PageNumber } from './PageNumber';

type Props = {
  page: Page;
  pageId: PageId;
  onStartOver: () => void;
};

export function EpiloguePage({ page, pageId, onStartOver }: Props) {
  const paragraphs = page.body.split(/\n\s*\n/);

  return (
    <article className="epilogue-page page-turn" aria-label={`Page ${pageId}`}>
      <p className="ending-kicker">One more thing&hellip;</p>
      <div className="page-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>
      <div className="ending-actions">
        <button type="button" className="book-button" onClick={onStartOver}>
          Start over
        </button>
      </div>
      <PageNumber pageId={pageId} />
    </article>
  );
}
