import type { RuleChange } from '../types';

/** Normalise text for comparison: lowercase, collapse whitespace */
function normalise(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim();
}

/**
 * Very simple similarity score 0–1 between two strings.
 * 1 = identical after normalisation, 0 = completely different.
 */
function similarity(a: string, b: string): number {
  const na = normalise(a);
  const nb = normalise(b);
  if (na === nb) return 1;
  const longer = Math.max(na.length, nb.length);
  if (longer === 0) return 1;
  // Character-level overlap from the start
  const shorter = Math.min(na.length, nb.length);
  let matching = 0;
  for (let i = 0; i < shorter; i++) {
    if (na[i] === nb[i]) matching++;
  }
  return matching / longer;
}

/**
 * Compare two sets of parsed PDF sections and return a list of changes.
 * Sections are matched by normalised heading.
 */
export function compareRuleSections(
  oldSections: { heading: string; body: string }[],
  newSections: { heading: string; body: string }[],
): RuleChange[] {
  const changes: RuleChange[] = [];

  const oldMap = new Map(
    oldSections.map(s => [normalise(s.heading), s])
  );
  const newMap = new Map(
    newSections.map(s => [normalise(s.heading), s])
  );

  // Added or modified
  for (const [key, newSec] of newMap) {
    const oldSec = oldMap.get(key);
    if (!oldSec) {
      // New section not in old version
      changes.push({
        id: `added-${key.slice(0, 40)}`,
        heading: newSec.heading,
        type: 'added',
        newText: newSec.body,
      });
    } else {
      // Section exists in both — check if body changed meaningfully
      const sim = similarity(oldSec.body, newSec.body);
      if (sim < 0.97) {
        changes.push({
          id: `modified-${key.slice(0, 40)}`,
          heading: newSec.heading,
          type: 'modified',
          oldText: oldSec.body,
          newText: newSec.body,
        });
      }
    }
  }

  // Removed (in old but not in new)
  for (const [key, oldSec] of oldMap) {
    if (!newMap.has(key)) {
      changes.push({
        id: `removed-${key.slice(0, 40)}`,
        heading: oldSec.heading,
        type: 'removed',
        oldText: oldSec.body,
      });
    }
  }

  return changes;
}
