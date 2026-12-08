import { createContext, useContext, useRef, useState, type PropsWithChildren } from 'react';
import { illustrationOptions, initialPublications } from './data';
import type { Publication, PublicationFields, PublicationSource } from './types';

const PublicationContext = createContext<PublicationSource | null>(null);

export function PublicationProvider({
  source,
  children,
}: PropsWithChildren<{ source: PublicationSource }>) {
  return <PublicationContext.Provider value={source}>{children}</PublicationContext.Provider>;
}

export function LocalPublicationProvider({ children }: PropsWithChildren) {
  const [publications, setPublications] = useState(initialPublications);
  const nextId = useRef(1);

  function get(id: string) {
    return publications.find((item) => item.id === id);
  }

  async function add(fields: PublicationFields) {
    const publication: Publication = {
      ...fields,
      id: `local-publication-${nextId.current++}`,
      votes: 0,
    };
    setPublications((previous) => [publication, ...previous]);
  }

  async function update(id: string, fields: PublicationFields) {
    setPublications((previous) =>
      previous.map((item) => (item.id === id ? { ...item, ...fields } : item)),
    );
  }

  async function remove(id: string) {
    setPublications((previous) => previous.filter((item) => item.id !== id));
  }

  return (
    <PublicationProvider
      source={{
        publications,
        status: 'ready',
        simulated: true,
        canManage: true,
        illustrations: illustrationOptions,
        get,
        add,
        update,
        remove,
      }}
    >
      {children}
    </PublicationProvider>
  );
}

export function usePublications() {
  const source = useContext(PublicationContext);
  if (!source) throw new Error('PublicationProvider manquant');
  return source;
}
