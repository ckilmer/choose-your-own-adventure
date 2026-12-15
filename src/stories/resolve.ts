import type { AliasPage, Book, Page, PageId } from './types';

export function isAliasPage(page: Page | AliasPage): page is AliasPage {
  return 'aliasOf' in page && page.aliasOf !== undefined;
}

/** Follow alias pages to the underlying page that supplies the content. */
export function resolvePage(book: Book, id: PageId): Page | undefined {
  const seen = new Set<PageId>();
  let current: Page | AliasPage | undefined = book[id];

  while (current && isAliasPage(current)) {
    if (seen.has(current.id)) return undefined; // alias cycle
    seen.add(current.id);
    current = book[current.aliasOf];
  }

  return current;
}
