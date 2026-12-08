import { describe, expect, it } from 'vitest';
import { initialPublications as publications } from './data';
import { sortPublications, voteCount } from './votes';

describe('votes de démonstration', () => {
  it('ajoute un soutien local et revient au compteur initial au retrait', () => {
    const publication = publications[0];
    expect(voteCount(publication, { [publication.id]: true })).toBe(publication.votes + 1);
    expect(voteCount(publication, { [publication.id]: false })).toBe(publication.votes);
  });

  it('classe par date ou soutien sans modifier les données initiales', () => {
    expect(sortPublications(publications, 'popular', {})[0].id).toBe('breaks');
    expect(
      sortPublications(publications, 'recent', {})
        .slice(0, 3)
        .map(({ id }) => id),
    ).toEqual(['holiday-timetables', 'depot-workshop', 'depot-health']);
    expect(publications[0].id).toBe('holiday-timetables');
  });
});
