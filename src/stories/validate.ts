import { stories } from './index.ts';
import { isAliasPage, resolvePage } from './resolve.ts';
import type { Book, Page, Story } from './types.ts';

declare const process:
  | { argv: string[]; exit(code?: number): never }
  | undefined;

export type ValidationResult = {
  ok: boolean;
  errors: string[];
};

/**
 * Validates the structural rules of a CYOA story graph.
 * Kept dependency-free so it can run in the browser (dev) or in Node.
 */
export function validateBook(graph: Book): ValidationResult {
  const errors: string[] = [];
  const ids = Object.keys(graph).map(Number);

  if (!graph[1]) {
    errors.push('Page 1 must exist and be the entry point.');
  } else if (isAliasPage(graph[1])) {
    errors.push('Page 1 must be an underlying page, not an alias.');
  }

  if (ids.length < 2) {
    errors.push('A story must have at least 2 pages.');
  }

  const canonicalPages = new Map<number, Page>();

  for (const rawId of ids) {
    const id = Number(rawId);
    const rawPage = graph[id];

    if (!Number.isInteger(id) || id < 1) {
      errors.push(`Page id ${rawId} must be a positive integer.`);
    }

    if (rawPage.id !== id) {
      errors.push(`Page ${id} has mismatched id field: ${rawPage.id}.`);
    }

    if (isAliasPage(rawPage)) {
      if (rawPage.aliasOf === id) {
        errors.push(`Alias page ${id} cannot point to itself.`);
      } else if (!(rawPage.aliasOf in graph)) {
        errors.push(`Alias page ${id} points to missing page ${rawPage.aliasOf}.`);
      } else if (!resolvePage(graph, rawPage.aliasOf)) {
        errors.push(`Alias page ${id} resolves through an alias cycle.`);
      }
      continue;
    }

    const page = rawPage;
    canonicalPages.set(id, page);

    if (!page.body || !page.body.trim()) {
      errors.push(`Page ${id} has no body text.`);
    }

    if (page.isEnding && page.isEpilogue) {
      errors.push(`Page ${id} cannot be both an ending and an epilogue.`);
    }

    if (page.isEnding) {
      if (page.choices && page.choices.length > 0) {
        errors.push(`Ending page ${id} must not have choices.`);
      }
      if (!page.destination || !page.destination.trim()) {
        errors.push(`Ending page ${id} is missing a destination.`);
      }
      if (!page.destinationNote || !page.destinationNote.trim()) {
        errors.push(`Ending page ${id} is missing a destinationNote.`);
      }
      if (!page.image || !page.image.trim()) {
        errors.push(`Ending page ${id} is missing an image.`);
      }
      if (page.epilogueTarget !== undefined) {
        const target = resolvePage(graph, page.epilogueTarget);
        if (!target) {
          errors.push(`Ending page ${id} points to missing epilogue page ${page.epilogueTarget}.`);
        } else if (!target.isEpilogue) {
          errors.push(
            `Ending page ${id} epilogueTarget ${page.epilogueTarget} is not marked isEpilogue.`,
          );
        }
      }
    } else if (page.isEpilogue) {
      if (page.choices && page.choices.length > 0) {
        errors.push(`Epilogue page ${id} must not have choices.`);
      }
      if (page.destination || page.destinationNote || page.image) {
        errors.push(`Epilogue page ${id} should not have ending-only fields.`);
      }
    } else {
      if (page.destination || page.destinationNote || page.image) {
        errors.push(`Non-ending page ${id} should not have ending-only fields.`);
      }
      if (!page.choices || page.choices.length === 0) {
        errors.push(`Page ${id} is a dead end but is not marked isEnding or isEpilogue.`);
      } else if (page.choices.length < 2) {
        errors.push(`Page ${id} is not an ending or epilogue but has fewer than 2 choices.`);
      }
    }

    const seenTargets = new Set<number>();
    for (const choice of page.choices ?? []) {
      if (!choice.label || !choice.label.trim()) {
        errors.push(`Page ${id} has a choice with an empty label.`);
      }
      if (!(choice.target in graph)) {
        errors.push(`Page ${id} points to missing target page ${choice.target}.`);
      } else {
        const resolvedTarget = resolvePage(graph, choice.target);
        if (!resolvedTarget) {
          errors.push(`Page ${id} points to target page ${choice.target} with an alias cycle.`);
        } else if (resolvedTarget.id === id) {
          errors.push(`Page ${id} has a choice pointing back to its own underlying page.`);
        }
      }
      if (choice.target === id) {
        errors.push(`Page ${id} has a choice pointing to itself.`);
      }
      if (seenTargets.has(choice.target)) {
        errors.push(`Page ${id} has multiple choices pointing to page ${choice.target}.`);
      }
      seenTargets.add(choice.target);
      if (choice.answer) {
        const { key, label, value } = choice.answer;
        if (!key?.trim() || !label?.trim() || !value?.trim()) {
          errors.push(`Page ${id} has a choice with an incomplete answer tag.`);
        }
      }
      if (choice.condition) {
        const { key, value } = choice.condition;
        if (!key?.trim()) {
          errors.push(`Page ${id} has a choice condition with an empty key.`);
        }
        const values = Array.isArray(value) ? value : [value];
        if (values.length === 0 || values.some((item) => !item?.trim())) {
          errors.push(`Page ${id} has a choice condition with an empty value.`);
        }
        const knownKey = [...canonicalPages.values(), ...Object.values(graph)]
          .filter((candidate): candidate is Page => !isAliasPage(candidate))
          .some((candidate) =>
            (candidate.choices ?? []).some((item) => item.answer?.key === key),
          );
        if (key && !knownKey) {
          errors.push(
            `Page ${id} has a choice condition referencing unknown answer key "${key}".`,
          );
        }
      }
    }
  }

  const outgoingTargets = (id: number): number[] => {
    const page = resolvePage(graph, id);
    if (!page) return [];
    const targets = (page.choices ?? []).map((choice) => choice.target);
    if (page.epilogueTarget !== undefined) targets.push(page.epilogueTarget);
    return targets;
  };

  // Reachability: every page number (including aliases) should be reachable from page 1.
  const reachable = new Set<number>();
  const queue = [1];
  while (queue.length > 0) {
    const id = queue.shift()!;
    if (!(id in graph) || reachable.has(id)) continue;
    reachable.add(id);
    for (const target of outgoingTargets(id)) {
      queue.push(target);
    }
  }

  for (const id of ids) {
    if (!reachable.has(id)) {
      errors.push(`Page ${id} is unreachable from page 1.`);
    }
  }

  // Every underlying story page (except epilogues) should reach an ending.
  const canReachEnding = new Set<number>();
  const canonicalIds = [...canonicalPages.keys()];
  const ends = canonicalIds.filter((id) => canonicalPages.get(id)!.isEnding);
  const reverseQueue = [...ends];
  while (reverseQueue.length > 0) {
    const id = reverseQueue.shift()!;
    if (canReachEnding.has(id)) continue;
    canReachEnding.add(id);
    for (const sourceId of canonicalIds) {
      const source = canonicalPages.get(sourceId)!;
      const targets = (source.choices ?? [])
        .map((choice) => resolvePage(graph, choice.target)?.id)
        .filter((targetId): targetId is number => targetId !== undefined);
      if (targets.includes(id)) {
        reverseQueue.push(sourceId);
      }
    }
  }

  for (const id of ids) {
    if (isAliasPage(graph[id])) continue;
    const page = canonicalPages.get(id);
    if (!page || page.isEpilogue) continue;
    if (!canReachEnding.has(id)) {
      errors.push(`Page ${id} cannot reach any ending.`);
    }
  }

  return { ok: errors.length === 0, errors };
}

export function validateStory(story: Story): ValidationResult {
  const bookResult = validateBook(story.book);
  const errors = [...bookResult.errors];

  if (!story.id?.trim()) {
    errors.push('Story is missing an id.');
  }

  if (story.restartPage !== undefined && story.restartPage !== 0) {
    if (!(story.restartPage in story.book)) {
      errors.push(`Story restartPage ${story.restartPage} does not exist in the book.`);
    }
  }

  if (story.summaryOrder) {
    const seen = new Set<string>();
    const canonicalPages = Object.values(story.book).filter(
      (page): page is Page => !isAliasPage(page),
    );
    for (const key of story.summaryOrder) {
      if (seen.has(key)) {
        errors.push(`Story summaryOrder has duplicate key "${key}".`);
      }
      seen.add(key);
      const found = canonicalPages.some((page) =>
        (page.choices ?? []).some((choice) => choice.answer?.key === key),
      );
      if (!found) {
        errors.push(`Story summaryOrder key "${key}" is not used by any choice answer.`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

export function validateStories(list: Story[]): Map<string, ValidationResult> {
  return new Map(list.map((story) => [story.id, validateStory(story)]));
}

// Run directly with `node src/stories/validate.ts` (Node 22.6+ with type stripping).
const isDirectRun =
  typeof process !== 'undefined' &&
  process.argv[1] &&
  import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/'));

if (isDirectRun) {
  let failed = false;
  for (const story of stories) {
    const result = validateStory(story);
    if (result.ok) {
      const ids = Object.keys(story.book).map(Number);
      const underlying = new Set(
        ids.map((id) => resolvePage(story.book, id)?.id).filter((id) => id !== undefined),
      ).size;
      const endings = Object.values(story.book).filter(
        (page): page is Page => !isAliasPage(page) && !!page.isEnding,
      ).length;
      console.log(
        `Story "${story.id}" is valid: ${ids.length} page numbers (${underlying} underlying pages), ${endings} endings.`,
      );
    } else {
      failed = true;
      console.error(`Story "${story.id}" failed validation:`);
      for (const error of result.errors) {
        console.error(`  - ${error}`);
      }
    }
  }
  if (failed && typeof process !== 'undefined') {
    process.exit(1);
  }
}
