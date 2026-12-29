import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { cooldown, RateLimited, RetryQueue } from './retry-queue';

const first = 'https://zzz.example/Event';
const second = first + '/Puzzle';
let directory: string;
let now: number;
let queue: RetryQueue;
const openQueue = () => new RetryQueue(join(directory, 'queue.json'), () => now);

beforeEach(async () => {
    directory = await mkdtemp(join(tmpdir(), 'parser-queue-'));
    now = Date.parse('2026-12-29T00:00:00Z');
    queue = openQueue();
});
afterEach(async () => { await rm(directory, {recursive: true, force: true}); });

it('pauses only the affected host, deduplicates and resumes after restart', async () => {
    const read = vi.fn(async () => 'ok');
    await expect(queue.request(first, async () => { throw new RateLimited(first); })).rejects.toThrow('429');
    for (const url of [first, second, second]) {
        await expect(queue.request(url, read)).rejects.toThrow('Queued');
    }
    expect(read).not.toHaveBeenCalled();
    expect(await queue.request('https://other.example/Event', read)).toBe('ok');
    const resumed = openQueue();
    await resumed.load();
    expect(resumed.pending()[0].urls).toEqual([first, second]);
    expect(resumed.next(first)).toBe(now + cooldown);
    now += cooldown;
    await resumed.request(first, read);
    expect(resumed.pending()[0].urls).toEqual([second]);
    await resumed.request(second, read);
    const restored = openQueue();
    await restored.load();
    expect(restored.pending()).toEqual([]);
});

it.each(['120', 'Tue, 29 Dec 2026 00:02:00 GMT'])('honors Retry-After %s and extends on a new 429', async header => {
    const blocked = async () => { throw new RateLimited(first, header); };
    await expect(queue.request(first, blocked)).rejects.toThrow('429');
    expect(queue.next(first)).toBe(now + 120000);
    now += 120000;
    await expect(queue.request(second, async () => { throw new RateLimited(second, 'invalid'); })).rejects.toThrow('429');
    expect(queue.next(first)).toBe(now + cooldown);
});

it('does not queue unrelated failures', async () => {
    await expect(queue.request(first, async () => { throw new Error('404'); })).rejects.toThrow('404');
    expect(queue.pending()).toEqual([]);
});
