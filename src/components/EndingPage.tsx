import { useState } from 'react';
import type { Page } from '../book/pages';
import { PageNumber } from './PageNumber';

type Props = {
  page: Page;
  onStartOver: () => void;
};

export function EndingPage({ page, onStartOver }: Props) {
  const [showEpilogue, setShowEpilogue] = useState(false);
  const paragraphs = page.body.split(/\n\s*\n/);
  const imageSrc = page.image ? `${import.meta.env.BASE_URL}${page.image}` : undefined;

  return (
    <article className="ending-page page-turn" aria-label={`Page ${page.id}`}>
      <p className="ending-kicker">Your adventure leads to&hellip;</p>
      <h2 className="ending-destination">{page.destination}</h2>

      {imageSrc && (
        <figure className="ending-figure">
          <img
            src={imageSrc}
            alt={`Illustration of ${page.destination}`}
            className="ending-image"
            loading="lazy"
          />
        </figure>
      )}

      <div className="page-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>

      <blockquote className="ending-note">{page.destinationNote}</blockquote>

      <div className="ending-actions">
        <button type="button" className="book-button" onClick={onStartOver}>
          Start over
        </button>
        <button
          type="button"
          className="book-button book-button-quiet"
          onClick={() => setShowEpilogue((visible) => !visible)}
          aria-expanded={showEpilogue}
        >
          {showEpilogue ? 'Close the back cover' : 'One more thing...'}
        </button>
      </div>

      {showEpilogue && (
        <section className="epilogue" aria-label="Epilogue">
          <h3>One more thing&hellip;</h3>
          {/* TODO: Replace with your real closing message, booking link, or packing list. */}
          <p>
            Whichever page you landed on, the best part is who is coming with you. Pack
            comfy shoes, bring a book for the journey, and let&rsquo;s go.
          </p>
          <p className="epilogue-small">TODO: add a booking link or personal message here.</p>
        </section>
      )}

      <PageNumber pageId={page.id} />
    </article>
  );
}
