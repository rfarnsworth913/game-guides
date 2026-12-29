import { readFile } from 'node:fs/promises';
import { writeRunReport } from './run-report';

export const cooldown = 15 * 60_000;
type Pending = { host: string; retryAt: string; urls: string[] };

export class RateLimited extends Error {
    constructor(url: string, readonly retryAfter?: string) {
        super('HTTP 429 at ' + url);
    }
}

// Only retry URLs when requested by the configured parser. Disk entries never authorize navigation.
export class RetryQueue {
    private readonly hosts = new Map<string, Pending>();
    constructor(private readonly path: string, private readonly now = Date.now) {}

    async load(): Promise<void> {
        const data = await readFile(this.path, 'utf8').catch((error: NodeJS.ErrnoException) => {
            if (error.code !== 'ENOENT') { throw error; }
            return '[]';
        });
        const entries = JSON.parse(data) as Pending[];
        for (const entry of entries) { this.hosts.set(entry.host, entry); }
    }

    pending(): Pending[] { return [...this.hosts.values()]; }

    next(url: string): number | undefined {
        const entry = this.hosts.get(new URL(url).hostname);
        return entry?.urls.includes(url) ? Date.parse(entry.retryAt) : globalThis.undefined;
    }

    async request<T>(url: string, fetchSource: () => Promise<T>): Promise<T> {
        const host = new URL(url).hostname;
        let entry = this.hosts.get(host);
        if (!entry || Date.parse(entry.retryAt) <= this.now()) {
            try {
                const result = await fetchSource();
                if (entry?.urls.includes(url)) {
                    entry.urls = entry.urls.filter(item => item !== url);
                    if (!entry.urls.length) { this.hosts.delete(host); }
                    await writeRunReport(this.path, this.pending());
                }
                return result;
            } catch (error) {
                if (!(error instanceof RateLimited)) { throw error; }
                const value = error.retryAfter?.trim() ?? '';
                const now = this.now();
                const until = /^\d+$/.test(value) ? now + Number(value) * 1000 : Date.parse(value);
                const retryAt = new Date(until > now && until <= 8.64e15 ? until : now + cooldown).toISOString();
                entry = {host, retryAt, urls: entry?.urls ?? []};
                this.hosts.set(host, entry);
                console.warn('HTTP 429 at ' + host + ', queued until ' + retryAt);
            }
        }
        if (!entry.urls.includes(url)) { entry.urls.push(url); }
        await writeRunReport(this.path, this.pending());
        throw new Error('HTTP 429 cooldown on ' + host + '. Queued until ' + entry.retryAt + ': ' + url);
    }
}
