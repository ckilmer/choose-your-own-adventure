import { createContext, useContext } from 'react';
import type { PageId, Selection } from '../stories/types';

type BookView = {
  activePageId: PageId;
  selections: Selection[];
};

export const BookViewContext = createContext<BookView>({
  activePageId: 0,
  selections: [],
});

export function useBookView() {
  return useContext(BookViewContext);
}
