import type { IncomingMessage, ServerResponse } from 'node:http';
import type { ApiDependencies } from '../../app/app.types';
import { ApiError } from '../../core/errors/app-error';
import { jsonBody } from '../../core/http/request-body';
import { respond } from '../../core/http/response';
import { canAccessGame, canAccessFeature } from '@common/workspace/game-overview';
import type { Collection } from 'mongodb';
import type { RedemptionCode } from '@lib/types/redemption-code.type';

export class RedemptionRepository {
    constructor(private readonly catalog: Collection<RedemptionCode & {_id: string}>,
        private readonly claims: Collection<{_id: string; user: string; codeId: string}>) {}

    async list(games: string[], user?: string) {
        const records = await this.catalog.find({game: {$in: games}, status: 'active',
            $or: [{expiresAt: {$exists: false}}, {expiresAt: {$gt: new Date().toISOString()}}]},
        {projection: {_id: 0}}).toArray();
        const claimed = user ? await this.claims.distinct('codeId', {user, codeId: {$in: records.map(row => row.id)}}) : [];
        return records.map(row => ({...row, redeemed: claimed.includes(row.id)}));
    }

    async mark(user: string, codeId: string, redeemed: boolean) {
        const key = {_id: JSON.stringify([user, codeId])};
        if (redeemed) {await this.claims.updateOne(key, {$set: {user, codeId}}, {upsert: true});}
        else {await this.claims.deleteOne(key);}
    }
}

export async function redemptionRoute(request: IncomingMessage, response: ServerResponse, dependencies: ApiDependencies) {
    const write = request.method === 'PATCH';
    if (!write && request.method !== 'GET') {throw new ApiError(405, 'Method not allowed.');}
    const user = write || request.headers.authorization ? await dependencies.security.requireUser(request, write) : null;
    const {repository} = dependencies;
    if (!repository.codes || !repository.list) {throw new ApiError(503, 'Codes unavailable.');}
    const editor = user?.editor ?? false;
    const games = (await repository.list()).filter(game => canAccessGame(game, editor) && canAccessFeature(game, 'events', editor));
    const codes = await repository.codes.list(games.map(game => game.gameId), user?.id);
    if (write && user) {
        const body = await jsonBody(request) as {id?: string; redeemed?: boolean} | null;
        if (!body?.id || typeof body.redeemed !== 'boolean' || !codes.some(code => code.id === body.id)) {
            throw new ApiError(400, 'Invalid or expired code.');
        }
        await repository.codes.mark(user.id, body.id, body.redeemed);
        respond(response, 200, {redeemed: body.redeemed});
    } else {respond(response, 200, codes);}
}
