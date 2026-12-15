import {toWorkspaceProgress,storeProgress,type RankIds,type StoredState} from './character-progress-document';
import { BSON, Collection } from 'mongodb';
import type { ProgressSnapshot } from "@lib/types/player-progress.type";
import { validProgressState } from "@common/player/player-progress";
import { ApiError } from '../../core/errors/app-error';
import { progressDates } from '@common/player/progress-activity';
export type ProgressDocument = Omit<ProgressSnapshot,'state'> & { _id: string; state:StoredState };
export class ProgressRepository {
    constructor(private readonly collection: Collection<ProgressDocument>, private readonly games?:Collection) {}

    private async rankIds(state:StoredState, changes:ProgressSnapshot['state']={}):Promise<RankIds> {
        const ids=new Set<string>();
        for (const [key,{characterProgress:p}] of Object.entries(state)) {
            if (p?.current.ascensionRankId || p?.target?.ascensionRankId) {ids.add(key.split('/')[0]);}
        }
        for (const [key,{characterCollection:p}] of Object.entries(changes)) {
            if (p?.ascensionRank!==globalThis.undefined || p?.target?.ascensionRank!==globalThis.undefined) {ids.add(key.split('/')[0]);}
        }
        if (!ids.size || !this.games) {return new Map();}
        const rules=await this.games.find<{characterRules:{id:string;ascensionRanks:{id:string}[]}}>(
            {characterSchema:1,'characterRules.id':{$in:[...ids]}},
            {projection:{'characterRules.id':1,'characterRules.ascensionRanks.id':1}},
        ).toArray();
        return new Map(rules.map(({characterRules:r})=>[r.id,r.ascensionRanks.map(rank=>rank.id)]));
    }
    async read(user: string): Promise<ProgressSnapshot> {
        const doc = await this.collection.findOne({ _id: user });
        return { revision: doc?.revision ?? 0, state: toWorkspaceProgress(doc?.state ?? {},await this.rankIds(doc?.state ?? {})), ...(doc?.gameUpdatedAt ? { gameUpdatedAt: doc.gameUpdatedAt } : {}) };
    }
    async patch(
        user: string,
        revision: number,
        changes: ProgressSnapshot['state'],
        enhancements?:ReadonlyMap<string,string>,
    ): Promise<ProgressSnapshot> {
        const doc = await this.collection.findOne({ _id:user });
        const ranks=await this.rankIds(doc?.state ?? {},changes);
        const current = {revision:doc?.revision ?? 0,state:toWorkspaceProgress(doc?.state ?? {},ranks),gameUpdatedAt:doc?.gameUpdatedAt};
        if (current.revision !== revision) {
            throw new ApiError(409, 'Progress changed in another browser. Reload before retrying.');
        }
        const state = { ...current.state, ...changes };
        const gameUpdatedAt = progressDates(current.state, state, current.gameUpdatedAt);
        if (BSON.calculateObjectSize({ state }) > 8 * 1024 * 1024) {
            throw new ApiError(413, 'Account progress is too large.');
        }
        if (!validProgressState(state, null)) {
            throw new ApiError(400, 'Invalid player progress.');
        }
        const stored={...doc?.state,...storeProgress(changes,enhancements,ranks)};
        if (revision === 0) {
            try {
                await this.collection.insertOne({ _id: user, revision: 1, state:stored, gameUpdatedAt });
            } catch (error) {
                if ((error as { code?: number }).code === 11000) {
                    throw new ApiError(409, 'Progress changed. Reload before retrying.');
                }
                throw error;
            }
        } else {
            const result = await this.collection.updateOne(
                { _id: user, revision },
                { $set: { state:stored, gameUpdatedAt }, $inc: { revision: 1 } },
            );
            if (!result.matchedCount) {
                throw new ApiError(409, 'Progress changed. Reload before retrying.');
            }
        }
        return { revision: revision + 1, state, gameUpdatedAt };
    }
}
