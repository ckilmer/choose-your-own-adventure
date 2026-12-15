import { book, type Book } from './pages.ts';

declare const process:
  | { argv: string[]; exit(code?: number): never }
  | undefined;

export type ValidationResult = {
  ok: boolean;
  errors: string[];
};

/**
 * Validates the structural rules of the CYOA graph.
 * Kept dependency-free so it can run in the browser (dev) or in Node.
 */
export function validateBook(graph: Book): ValidationResult {
  const errors: string[] = [];
  const ids = Object.keys(graph).map(Number);

  if (!graph[1]) {
    errors.push('Page 1 must exist and be the entry point.');
  }

  if (ids.length < 15 || ids.length > 25) {
    errors.push(`Expected roughly 15-25 pages, found ${ids.length}.`);
  }

  for (const rawId of ids) {
    const id = Number(rawId);
    const page = graph[id];

    if (!Number.isInteger(id) || id < 1) {
      errors.push(`Page id ${rawId} must be a positive integer.`);
    }

    if (page.id !== id) {
      errors.push(`Page ${id} has mismatched id field: ${page.id}.`);
    }

    if (!page.body || !page.body.trim()) {
      errors.push(`Page ${id} has no body text.`);
    }

    if (page.choices && page.choices.length > 0) {
      if (page.isEnding) {
        errors.push(`Ending page ${id} should not have choices.`);
      }

      if (page.choices.length < 2) {
        errors.push(`Page ${id} is not an ending but has fewer than 2 choices.`);
      }

      for (const choice of page.choices) {
        if (!choice.label || !choice.label.trim()) {
          errors.push(`Page ${id} has a choice with an empty label.`);
        }
        if (!(choice.target in graph)) {
          errors.push(`Page ${id} points to missing target page ${choice.target}.`);
        }
        if (choice.target === id) {
          errors.push(`Page ${id} has a choice pointing to itself.`);
        }
      }
    } else if (!page.isEnding) {
      errors.push(`Page ${id} is a dead end but is not marked isEnding.`);
    }

    if (page.isEnding) {
      if (!page.destination || !page.destination.trim()) {
        errors.push(`Ending page ${id} is missing a destination.`);
      }
      if (!page.destinationNote || !page.destinationNote.trim()) {
        errors.push(`Ending page ${id} is missing a destinationNote.`);
      }
      if (!page.image || !page.image.trim()) {
        errors.push(`Ending page ${id} is missing an image.`);
      }
      if (page.choices && page.choices.length > 0) {
        errors.push(`Ending page ${id} must not have choices.`);
      }
    } else if (page.destination || page.destinationNote || page.image) {
      errors.push(`Non-ending page ${id} should not have ending-only fields.`);
    }
  }

  // Reachability: every page should be reachable from page 1, and every
  // non-ending page should be able to reach at least one ending.
  const reachable = new Set<number>();
  const queue = [1];
  while (queue.length > 0) {
    const id = queue.shift()!;
    if (!(id in graph) || reachable.has(id)) continue;
    reachable.add(id);
    for (const choice of graph[id].choices ?? []) {
      queue.push(choice.target);
    }
  }

  for (const id of ids) {
    if (!reachable.has(id)) {
      errors.push(`Page ${id} is unreachable from page 1.`);
    }
  }

  const canReachEnding = new Set<number>();
  const ends = ids.filter((id) => graph[id].isEnding);
  const reverseQueue = [...ends];
  while (reverseQueue.length > 0) {
    const id = reverseQueue.shift()!;
    if (canReachEnding.has(id)) continue;
    canReachEnding.add(id);
    for (const sourceId of ids) {
      if ((graph[sourceId].choices ?? []).some((choice) => choice.target === id)) {
        reverseQueue.push(sourceId);
      }
    }
  }

  for (const id of ids) {
    if (!canReachEnding.has(id)) {
      errors.push(`Page ${id} cannot reach any ending.`);
    }
  }

  return { ok: errors.length === 0, errors };
}

// Run directly with `node src/book/validate.ts` (Node 22.6+ with type stripping).
const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'));

if (isDirectRun) {
  const result = validateBook(book);
  if (result.ok) {
    console.log(`Book is valid: ${Object.keys(book).length} pages, ${Object.values(book).filter((p) => p.isEnding).length} endings.`);
  } else {
    console.error('Book validation failed:');
    for (const error of result.errors) {
      console.error(`  - ${error}`);
    }
    process.exit(1);
  }
}
