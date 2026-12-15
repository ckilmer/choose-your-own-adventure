import { useState } from 'react';
import type { Page, PageId, Selection, Story } from '../stories/types';
import { PageNumber } from './PageNumber';

type Props = {
  page: Page;
  pageId: PageId;
  story: Story;
  selections: Selection[];
  onStartOver: () => void;
  onTurnTo: (target: number) => void;
};

export function EndingPage({ page, pageId, story, selections, onStartOver, onTurnTo }: Props) {
  const [showInlineEpilogue, setShowInlineEpilogue] = useState(false);
  const paragraphs = page.body.split(/\n\s*\n/);
  const imageSrc = page.image ? `${import.meta.env.BASE_URL}${page.image}` : undefined;

  const lead = story.endingLead?.replace('{destination}', page.destination ?? '');
  const order = story.summaryOrder ?? [];
  const orderedSelections = [...selections].sort((a, b) => {
    const aIndex = order.indexOf(a.key);
    const bIndex = order.indexOf(b.key);
    return (aIndex === -1 ? Number.MAX_SAFE_INTEGER : aIndex) -
      (bIndex === -1 ? Number.MAX_SAFE_INTEGER : bIndex);
  });

  const epilogueTarget = page.epilogueTarget;
  const inlineEpilogue = epilogueTarget === undefined ? story.inlineEpilogue : undefined;
  const epilogueButtonLabel = story.epilogueButtonLabel ?? 'One more thing...';

  return (
    <article className="ending-page page-turn" aria-label={`Page ${pageId}`}>
      <p className="ending-kicker">{story.endingKicker ?? 'Your adventure leads to…'}</p>
      <h2 className="ending-destination">{page.destination}</h2>
      {lead && <p className="ending-lead">{lead}</p>}

      {imageSrc && (
        <figure className="ending-figure">
          <img
            src={imageSrc}
            alt={`Illustration of ${page.destination}`}
            className={`ending-image ending-image-${page.imageOrientation ?? 'landscape'}`}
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

      {orderedSelections.length > 0 && (
        <section className="ending-summary" aria-label="Your choices">
          <h3>You chose:</h3>
          <ul>
            {orderedSelections.map((item) => (
              <li key={item.key}>
                <span className="summary-label">{item.label}:</span>{' '}
                <span className="summary-value">{item.value}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="ending-actions">
        <button type="button" className="book-button" onClick={onStartOver}>
          Start over
        </button>
        {epilogueTarget !== undefined ? (
          <button
            type="button"
            className="book-button book-button-quiet"
            onClick={() => onTurnTo(epilogueTarget)}
          >
            {epilogueButtonLabel}
          </button>
        ) : inlineEpilogue ? (
          <button
            type="button"
            className="book-button book-button-quiet"
            onClick={() => setShowInlineEpilogue((visible) => !visible)}
            aria-expanded={showInlineEpilogue}
          >
            {showInlineEpilogue ? 'Close the back cover' : epilogueButtonLabel}
          </button>
        ) : null}
      </div>

      {inlineEpilogue && showInlineEpilogue && (
        <section className="epilogue" aria-label="Epilogue">
          <h3>{inlineEpilogue.title}</h3>
          {inlineEpilogue.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          {inlineEpilogue.small && (
            <p className="epilogue-small">{inlineEpilogue.small}</p>
          )}
        </section>
      )}

      <PageNumber pageId={pageId} />
    </article>
  );
}
