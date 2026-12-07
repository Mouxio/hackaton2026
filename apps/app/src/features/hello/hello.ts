import type { paths } from '@hackathon/contracts/hello';
import { serviceClient } from '../../shared/runtime';

const hello = serviceClient<paths>('hello');

/** Démonstration de la chaîne API-first : contrat → types → service → gateway → app. */
export async function fetchGreeting(name: string): Promise<string> {
  const { data, error } = await hello.GET('/greeting', { params: { query: { name } } });
  if (error) throw new Error(error.message ?? error.error);
  return data.message;
}
