type Props = {
  onOpen: () => void;
};

export function Cover({ onOpen }: Props) {
  return (
    <article className="cover page-turn" aria-label="Cover">
      <div className="cover-frame">
        <p className="cover-kicker">A Choose Your Own Adventure</p>
        <h1 className="cover-title">Where Should We Go Next?</h1>
        <p className="cover-subtitle">
          A Christmas adventure for <span className="cover-name">[Her Name]</span>
        </p>
        <div className="cover-ornament" aria-hidden="true">
          &#10022;
        </div>
        {/* TODO: Replace the placeholder name and author credit. */}
        <p className="cover-credit">written by [Your Name]</p>
        <p className="cover-year">MMXXVI</p>
      </div>
      <button type="button" className="open-button" onClick={onOpen}>
        Open the book
      </button>
    </article>
  );
}
