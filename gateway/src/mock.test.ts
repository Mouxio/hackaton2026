import { describe, expect, it } from 'vitest';
import { mockResponse, type OpenApiDoc } from './mock';

const contract: OpenApiDoc = {
  info: { title: 'lines' },
  paths: {
    '/lines/{id}': {
      get: { responses: { '200': { content: { 'application/json': { example: { id: '42' } } } } } },
      delete: { responses: { '204': {} } },
    },
    '/lines': {
      post: {
        responses: {
          '400': {},
          '201': { content: { 'application/json': { examples: { a: { value: { id: 'new' } } } } } },
        },
      },
    },
  },
};

describe('mockResponse', () => {
  it('returns the 2xx example of a templated path', async () => {
    const res = mockResponse(contract, 'GET', '/lines/42');
    expect(res.status).toBe(200);
    expect(res.headers.get('X-Mock')).toBe('contract');
    expect(await res.json()).toEqual({ id: '42' });
  });
  it('uses the first named example and the declared 2xx code', async () => {
    const res = mockResponse(contract, 'POST', '/lines');
    expect(res.status).toBe(201);
    expect(await res.json()).toEqual({ id: 'new' });
  });
  it('answers without body when the contract has none', () => {
    expect(mockResponse(contract, 'DELETE', '/lines/7').status).toBe(204);
  });
  it('rejects an undeclared method or path', () => {
    expect(mockResponse(contract, 'PUT', '/lines/7').status).toBe(405);
    expect(mockResponse(contract, 'GET', '/lines/7/stops').status).toBe(404);
  });
});
