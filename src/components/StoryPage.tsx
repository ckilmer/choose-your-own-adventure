import type { Choice, Page, PageId, Selection } from '../stories/types';
import { matchesCondition } from '../stories/conditions';
import { ChoiceList } from './ChoiceList';
import { PageNumber } from './PageNumber';

type Props = {
  page: Page;
  pageId: PageId;
  selections: Selection[];
  onChoose: (choice: Choice) => void;
};

export function StoryPage({ page, pageId, selections, onChoose }: Props) {
  const paragraphs = page.body.split(/\n\s*\n/);
  const availableChoices = page.choices?.filter(
    (choice) => !choice.condition || matchesCondition(choice.condition, selections),
  );

  return (
    <article
      className={`story-page page-turn${pageId === 1 ? ' first-page' : ''}`}
      aria-label={`Page ${pageId}`}
    >
      <div className="page-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>
      {availableChoices && (
        <ChoiceList choices={availableChoices} onChoose={onChoose} />
      )}
      <PageNumber pageId={pageId} />
    </article>
  );
}
