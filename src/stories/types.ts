export type PageId = number;

export type AnswerTag = {
  key: string;
  label: string;
  value: string;
};

export type ChoiceCondition = {
  /** Answer key to check in the reader's selections. */
  key: string;
  /** Required value, or a list of acceptable values. */
  value: string | string[];
};

export type Choice = {
  label: string;
  target: PageId;
  /** Optional metadata recording the answer behind this choice (used on ending summaries). */
  answer?: AnswerTag;
  /** Only show this choice when the reader's selections match the condition. */
  condition?: ChoiceCondition;
};

export type Page = {
  id: PageId;
  body: string;
  choices?: Choice[];
  isEnding?: boolean;
  destination?: string;
  destinationNote?: string;
  image?: string;
  /** Which 4:3 or 3:4 frame to fit the ending photo into (defaults to landscape). */
  imageOrientation?: 'landscape' | 'portrait';
  /** Ending pages only: page to open via the "One more thing..." button. */
  epilogueTarget?: PageId;
  /** A closing page reached from an ending, not itself an ending. */
  isEpilogue?: boolean;
};

export type AliasPage = {
  id: PageId;
  /** Renders this underlying page while keeping this page number. */
  aliasOf: PageId;
};

export type Book = Record<PageId, Page | AliasPage>;

export type CoverContent = {
  kicker: string;
  tagline: string;
  title: string;
  author: string;
  /** Path under public/, e.g. 'cover-illustration.svg'. */
  image?: string;
};

export type InlineEpilogue = {
  title: string;
  paragraphs: string[];
  small?: string;
};

export type Story = {
  id: string;
  cover: CoverContent;
  book: Book;
  /** Kicker shown above the destination on ending pages. */
  endingKicker?: string;
  /** Optional sentence shown under the destination; `{destination}` is replaced. */
  endingLead?: string;
  /** Order of answer keys in the ending summary. */
  summaryOrder?: string[];
  /** Page to land on after "Start over". 0 (default) means the cover. */
  restartPage?: PageId;
  epilogueButtonLabel?: string;
  /** Used only when an ending has no epilogueTarget. */
  inlineEpilogue?: InlineEpilogue;
};

export type Selection = {
  sourcePage: PageId;
  key: string;
  label: string;
  value: string;
};
