import { vacationStory } from './vacation-story.ts';
import type { Story } from './types.ts';

/** All available stories. The first entry is the default when no `?story=` is given. */
export const stories: Story[] = [vacationStory];

export const defaultStoryId = vacationStory.id;

export function getStory(id: string | null | undefined): Story {
  if (id) {
    const match = stories.find((story) => story.id === id);
    if (match) return match;
  }
  return stories.find((story) => story.id === defaultStoryId) ?? stories[0];
}

/** Resolve a story from a URL query string, e.g. `?story=vacation-story`. */
export function resolveStoryFromLocation(search: string): Story {
  const params = new URLSearchParams(search);
  return getStory(params.get('story'));
}

export type { Book, Choice, Page, PageId, Story } from './types.ts';
