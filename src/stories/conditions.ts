import type { ChoiceCondition, Selection } from './types';

export function matchesCondition(
  condition: ChoiceCondition,
  selections: Selection[],
): boolean {
  const acceptable = Array.isArray(condition.value)
    ? condition.value
    : [condition.value];

  return selections.some(
    (selection) =>
      selection.key === condition.key && acceptable.includes(selection.value),
  );
}
