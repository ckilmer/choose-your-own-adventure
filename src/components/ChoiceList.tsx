import type { Choice } from '../book/pages';

type Props = {
  choices: Choice[];
  onChoose: (target: number) => void;
};

export function ChoiceList({ choices, onChoose }: Props) {
  return (
    <ul className="choice-list">
      {choices.map((choice) => (
        <li key={`${choice.target}-${choice.label}`}>
          <button
            type="button"
            className="choice-row"
            onClick={() => onChoose(choice.target)}
          >
            <span className="choice-label">{choice.label}</span>
            <span className="choice-turn">turn to page {choice.target}.</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
