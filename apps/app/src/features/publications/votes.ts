import type { Publication } from './types';

export type Votes = Record<string, boolean>;
export type PublicationOrder = 'recent' | 'popular';

export function voteCount(publication: Publication, votes: Votes) {
  return publication.votes + Number(votes[publication.id] === true);
}

export function sortPublications(
  publications: readonly Publication[],
  order: PublicationOrder,
  votes: Votes,
) {
  return [...publications].sort((a, b) => {
    const byDate = b.date.localeCompare(a.date);
    if (order === 'recent') return byDate;
    return voteCount(b, votes) - voteCount(a, votes) || byDate;
  });
}
