import { effect, inject, Injectable } from "@angular/core";
import type { GameImage } from "@lib/types/game-image.type";
import { AuthStore } from "../../../core/auth/auth.store";

/** Short-lived list cache; original files and metadata remain in the existing image API. */
@Injectable({ providedIn: "root" })
export class ImageLibraryService {
    private readonly auth = inject(AuthStore);
    private readonly cache: Map<string, { expires: number; result: Promise<Array<GameImage>> }> = new Map();
    constructor () { effect(() => { this.auth.user(); this.cache.clear(); }); }
    invalidate (game: string): void { this.cache.delete(game); }
    /** Aggregate existing game libraries; uploaded assets retain their owning game. */
    async listGlobal (refresh = false): Promise<Array<GameImage>> {
        const response = await this.auth.request("/api/games/registry");
        if (!response.ok) { throw new Error("Could not load the global image library."); }
        const data = await response.json() as { games?: Array<{ gameId: string }> };
        if (!Array.isArray(data.games)) { throw new Error("Invalid game library response."); }
        const libraries = await Promise.all(data.games.map(async game => this.list(game.gameId, refresh)));
        return [...new Map(libraries.flat().map(image => [image.url, image])).values()];
    }

    async list (game: string, refresh = false): Promise<Array<GameImage>> {
        const cached = this.cache.get(game);
        if (!refresh && cached && cached.expires > Date.now()) { return cached.result; }
        const result = this.load(game);
        this.cache.set(game, { expires: Date.now() + 60_000, result });
        return result;
    }

    private async load (game: string): Promise<Array<GameImage>> {
        try {
            const response = await this.auth.request(`/api/games/${game}/images`);
            if (!response.ok) { throw new Error("Could not load images. Please try again."); }
            const data = await response.json() as { images?: Array<GameImage> };
            if (!Array.isArray(data.images)) { throw new Error("Invalid image library response."); }
            return data.images;
        } catch (error) { this.cache.delete(game); throw error; }
    }
}
