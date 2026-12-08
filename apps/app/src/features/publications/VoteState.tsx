import { createContext, useContext, useState, type PropsWithChildren } from 'react';
import type { Votes } from './votes';

const VoteContext = createContext<{ votes: Votes; toggleVote: (id: string) => void } | null>(null);

export function VoteProvider({ children }: PropsWithChildren) {
  const [votes, setVotes] = useState<Votes>({});

  function toggleVote(id: string) {
    setVotes((previous) => ({ ...previous, [id]: !previous[id] }));
  }

  return <VoteContext.Provider value={{ votes, toggleVote }}>{children}</VoteContext.Provider>;
}

export function useVotes() {
  const context = useContext(VoteContext);
  if (!context) throw new Error('VoteProvider manquant');
  return context;
}
