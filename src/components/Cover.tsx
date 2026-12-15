import type { Story } from '../stories/types';

type Props = {
  story: Story;
  onOpen: () => void;
};

export function Cover({ story, onOpen }: Props) {
  const { cover } = story;
  const imageSrc = cover.image
    ? /^(https?:)?\/\//.test(cover.image) || cover.image.startsWith('data:')
      ? cover.image
      : `${import.meta.env.BASE_URL}${cover.image.replace(/^\/+/, '')}`
    : undefined;

  return (
    <article className="cover page-turn" aria-label="Cover">
      <div className="cover-book">
        <header className="cover-header">{cover.kicker}</header>

        <p className="cover-tagline">{cover.tagline}</p>

        <div className="cover-title-block">
          <h1 className="cover-title">{cover.title}</h1>
        </div>

        <p className="cover-byline">{cover.author}</p>

        <div className="cover-portal">
          {imageSrc ? (
            <img
              className="cover-art"
              src={imageSrc}
              alt={`${cover.title} cover illustration`}
            />
          ) : (
            <div className="cover-art" aria-hidden="true" />
          )}
          <svg
            className="cover-portal-frame"
            viewBox="0 0 400 480"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              fill="var(--paper)"
              d="M0 0 H400 V480 H0 Z M170 10 L230 10 A160 160 0 0 1 390 170 L390 448 L368 448 L368 470 L32 470 L32 448 L10 448 L10 170 A160 160 0 0 1 170 10 Z"
            />
            <path
              fillRule="evenodd"
              fill="var(--accent)"
              d="M170 10 L230 10 A160 160 0 0 1 390 170 L390 448 L368 448 L368 470 L32 470 L32 448 L10 448 L10 170 A160 160 0 0 1 170 10 Z M170 26 L230 26 A144 144 0 0 1 374 170 L374 432 L352 432 L352 454 L48 454 L48 432 L26 432 L26 170 A144 144 0 0 1 170 26 Z"
            />
            <path
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              d="M170 26 L230 26 A144 144 0 0 1 374 170 L374 432 L352 432 L352 454 L48 454 L48 432 L26 432 L26 170 A144 144 0 0 1 170 26 Z"
            />
            <path
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
              d="M170 10 L230 10 A160 160 0 0 1 390 170 L390 448 L368 448 L368 470 L32 470 L32 448 L10 448 L10 170 A160 160 0 0 1 170 10 Z"
            />
          </svg>
        </div>
      </div>

      <button type="button" className="cover-open" onClick={onOpen}>
        Open the book
      </button>
    </article>
  );
}
