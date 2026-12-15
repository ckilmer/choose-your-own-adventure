import type { Choice } from '../stories/types';

type Props = {
  choices: Choice[];
  onChoose: (choice: Choice) => void;
};

export function ChoiceList({ choices, onChoose }: Props) {
  return (
    <ul className="choice-list">
      {choices.map((choice) => (
        <li key={`${choice.target}-${choice.label}`}>
          <button
            type="button"
            className="choice-row"
            onClick={() => onChoose(choice)}
          >
            <span className="choice-label">{choice.label}</span>
            <span className="choice-turn">turn to page {choice.target}.</span>
          </button>
        </li>
      ))}
    </ul>
  );
}
