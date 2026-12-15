import type { Page } from '../book/pages';
import { ChoiceList } from './ChoiceList';
import { PageNumber } from './PageNumber';

type Props = {
  page: Page;
  onChoose: (target: number) => void;
};

export function StoryPage({ page, onChoose }: Props) {
  const paragraphs = page.body.split(/\n\s*\n/);

  return (
    <article className="story-page page-turn" aria-label={`Page ${page.id}`}>
      <div className="page-body">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph.trim()}</p>
        ))}
      </div>
      {page.choices && <ChoiceList choices={page.choices} onChoose={onChoose} />}
      <PageNumber pageId={page.id} />
    </article>
  );
}
