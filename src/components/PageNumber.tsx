import type { PageId } from '../stories/types';

type Props = {
  pageId: PageId;
};

export function PageNumber({ pageId }: Props) {
  return (
    <div className="page-number" aria-label={`Page ${pageId}`}>
      &mdash; {pageId} &mdash;
    </div>
  );
}
