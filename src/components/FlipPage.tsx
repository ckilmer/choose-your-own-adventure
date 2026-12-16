import { forwardRef, useCallback, useEffect, useRef } from 'react';
import type { MutableRefObject } from 'react';
import { useBookView } from '../state/bookView';
import { PageView, type PageViewProps } from './PageView';

type Props = Omit<PageViewProps, 'story' | 'selections'> & {
  story: PageViewProps['story'];
};

/**
 * A single page inside the page-flip book. react-pageflip needs each direct
 * child to forward a DOM ref to its root element.
 */
export const FlipPage = forwardRef<HTMLDivElement, Props>(function FlipPage(
  viewProps,
  forwardedRef,
) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { activePageId, selections } = useBookView();
  const active = activePageId === viewProps.pageId;

  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof forwardedRef === 'function') {
        forwardedRef(node);
      } else if (forwardedRef) {
        (forwardedRef as MutableRefObject<HTMLDivElement | null>).current = node;
      }
    },
    [forwardedRef],
  );

  // Keep off-path pages out of the tab order and accessibility tree.
  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    node.inert = !active;
    if (active) {
      node.removeAttribute('aria-hidden');
    } else {
      node.setAttribute('aria-hidden', 'true');
    }
  }, [active]);

  const { pageId } = viewProps;

  return (
    <div
      ref={setRootRef}
      data-page-id={pageId}
      data-density="hard"
      className={pageId === 0 ? 'flip-page flip-page-cover' : 'flip-page'}
    >
      <div className="flip-page-scroll">
        <PageView {...viewProps} selections={selections} />
      </div>
    </div>
  );
});
