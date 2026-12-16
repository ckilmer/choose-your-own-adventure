import type { Choice, PageId, Selection, Story } from '../stories/types';
import { Cover } from './Cover';
import { EndingPage } from './EndingPage';
import { EpiloguePage } from './EpiloguePage';
import { StoryPage } from './StoryPage';
import { resolvePage } from '../stories/resolve';

export type PageViewProps = {
  story: Story;
  pageId: PageId;
  selections: Selection[];
  onOpen: () => void;
  onChoose: (choice: Choice) => void;
  onStartOver: () => void;
  onTurnTo: (target: number) => void;
};

export function PageView({
  story,
  pageId,
  selections,
  onOpen,
  onChoose,
  onStartOver,
  onTurnTo,
}: PageViewProps) {
  if (pageId === 0) {
    return <Cover story={story} onOpen={onOpen} />;
  }

  const page = resolvePage(story.book, pageId);
  if (!page) return null;

  if (page.isEpilogue) {
    return <EpiloguePage page={page} pageId={pageId} onStartOver={onStartOver} />;
  }

  if (page.isEnding) {
    return (
      <EndingPage
        page={page}
        pageId={pageId}
        story={story}
        selections={selections}
        onStartOver={onStartOver}
        onTurnTo={onTurnTo}
      />
    );
  }

  return (
    <StoryPage
      page={page}
      pageId={pageId}
      selections={selections}
      onChoose={onChoose}
    />
  );
}
