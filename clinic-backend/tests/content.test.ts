import request from 'supertest';
import { afterAll, describe, expect, it } from 'vitest';
import { createApp } from '../src/app.js';
import { prisma } from '../src/config/database.js';
import { API, app, get } from './helpers.js';

afterAll(async () => {
  await prisma.$disconnect();
});

describe('content endpoints', () => {
  it('reports health', async () => {
    const res = await get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ data: { status: 'ok' } });
    expect(res.headers).not.toHaveProperty('x-powered-by');
  });

  it('lists services in display order', async () => {
    const res = await get('/services');
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(9);
    expect(Object.keys(res.body.data[0]).sort()).toEqual(['category', 'description', 'name', 'slug', 'visits']);
    expect(res.body.data[0].slug).toBe('dental-implants');
    expect(res.body.data[8].slug).toBe('check-up-and-cleaning');
  });

  it('returns one service with its explanation and dentists', async () => {
    const res = await get('/services/root-canal');
    expect(res.status).toBe(200);
    expect(res.body.data).toMatchObject({ slug: 'root-canal', name: 'Root canal treatment' });
    expect(res.body.data.steps[0]).toEqual({ title: expect.any(String), text: expect.any(String) });
    expect(res.body.data.faq[0]).toEqual({ question: expect.any(String), answer: expect.any(String) });
    expect(res.body.data.doctors.map((doctor: { slug: string }) => doctor.slug)).toEqual([
      'kamal-pandey',
      'ujjwal-ratna-tamrakar',
    ]);
    expect(res.body.data).not.toHaveProperty('id');
  });

  it('lists dentists with days, times and services', async () => {
    const res = await get('/doctors');
    expect(res.status).toBe(200);
    expect(res.body.data[1]).toMatchObject({
      slug: 'ujjwal-ratna-tamrakar',
      days: [0, 2, 4, 5],
      times: ['10:30', '12:30', '14:00', '16:00', '17:30'],
    });
    expect(res.body.data[1].services).toHaveLength(9);
    expect(res.body.data[1].services[0]).toEqual({ slug: 'dental-implants', name: 'Dental implants' });
  });

  it('pages posts, newest first', async () => {
    const first = await get('/posts?pageSize=2');
    expect(first.status).toBe(200);
    expect(first.body.meta).toEqual({ page: 1, pageSize: 2, total: 3 });
    expect(first.body.data.map((post: { publishedAt: string }) => post.publishedAt)).toEqual(['2026-12-14', '2026-11-23']);
    expect(first.body.data[0]).not.toHaveProperty('body');
    const second = await get('/posts?pageSize=2&page=2');
    expect(second.body.data).toHaveLength(1);
  });

  it('returns one post with its text', async () => {
    const res = await get('/posts/implant-bridge-or-denture');
    expect(res.status).toBe(200);
    expect(res.body.data.publishedAt).toBe('2026-10-30');
    expect(res.body.data.body).toHaveLength(3);
  });
});

describe('errors', () => {
  it.each(['/services/not-here', '/posts/not-here', '/not-a-route'])('answers 404 for %s', async (path) => {
    const res = await get(path);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: { code: 'NOT_FOUND', message: expect.any(String) } });
  });

  it.each(['/services/Bad_Slug', '/posts?page=0', '/posts?pageSize=51', '/posts?page=abc'])('answers 400 for %s', async (path) => {
    const res = await get(path);
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details[0]).toEqual({ field: expect.any(String), message: expect.any(String) });
  });

  it('answers 400 for broken JSON and 413 for a large body', async () => {
    const post = (body: string) => request(app).post(`${API}/appointments`).type('json').send(body);
    const broken = await post('{"date":');
    expect(broken.status).toBe(400);
    expect(broken.body).toEqual({ error: { code: 'VALIDATION_ERROR', message: 'The request could not be read.' } });
    const large = await post(JSON.stringify({ notes: 'x'.repeat(30_000) }));
    expect(large.status).toBe(413);
  });

  it('limits how many bookings one visitor can send', async () => {
    const limited = createApp({ rateLimitMax: 100, bookingRateLimitMax: 2 });
    const send = () => request(limited).post(`${API}/appointments`).send({});
    expect((await send()).status).toBe(400);
    expect((await send()).status).toBe(400);
    const res = await send();
    expect(res.status).toBe(429);
    expect(res.body.error.code).toBe('RATE_LIMITED');
    expect((await request(limited).get(`${API}/services`)).status).toBe(200);
  });

  it('only lets the configured site call it from a browser', async () => {
    const allowed = await get('/services').set('Origin', 'http://localhost:5173');
    expect(allowed.headers['access-control-allow-origin']).toBe('http://localhost:5173');
    const other = await get('/services').set('Origin', 'https://example.com');
    expect(other.headers).not.toHaveProperty('access-control-allow-origin');
  });
});
