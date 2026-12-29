import type { IncomingMessage, ServerResponse } from 'node:http';

export type Identity = { id: string; name: string; editor: boolean; csrf: string };
export type Security = {
    handle(request: IncomingMessage, response: ServerResponse, url: URL): Promise<boolean>;
    requireUser(request: IncomingMessage, write?: boolean): Promise<Identity>;
    requireEditor(request: IncomingMessage): Promise<Identity>;
};
export type Auth0Config = { origin: string; domain: string; clientId: string; audience: string; editors: string[] };
