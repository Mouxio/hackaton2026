import { describe, expect, it } from 'vitest';
import service from './index';

const call = (path: string) => service.fetch(new Request(`https://__NAME__.internal${path}`));

describe('__NAME__', () => {
  it('greets by name', async () => {
    const res = await call('/greeting?name=Ada');
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ message: 'Bonjour Ada !', service: '__NAME__' });
  });
  it('rejects a name longer than the contract allows', async () => {
    expect((await call(`/greeting?name=${'a'.repeat(51)}`)).status).toBe(400);
  });
  it('answers 404 outside the contract', async () => {
    expect((await call('/nope')).status).toBe(404);
  });
});
