import { RedemptionRepository } from '../modules/progress/redemption';
import type { GearSourceReview } from "@lib/types/gear-source.type";
import { createDatabaseClient } from '../core/database/connection';
import { Auth0Security } from '../core/auth/providers/auth0.provider';
import { ProgressRepository, ProgressDocument } from "../modules/progress/progress.repository";
import { readConfig } from "../config/environment";
import { GameRepository } from "../modules/games/games.repository";
import { createApi } from "./server";
import { GameLibraryRepository, type LibraryDocument } from '../modules/game-library/game-library.repository';
import type { CollectibleSourceReview, StorySourceReview, YouTubeStoryReview } from "@lib/types/content-review.type";

const config = readConfig();
const client = createDatabaseClient(config.uri);
try {
    await client.connect();
    const db = client.db(config.database);
    const repository = new GameRepository(
        db.collection(config.collection),
        db.collection(`${config.collection}_schema_v1_backup`),
        new RedemptionRepository(db.collection(`${config.collection}_codes`), db.collection(`${config.collection}_redemptions`)),
    );
    await repository.initialize();
    const auth = new Auth0Security(config.auth0);
    const progress = new ProgressRepository(db.collection<ProgressDocument>(`${config.collection}_player_progress`));
    const library=new GameLibraryRepository(db.collection<LibraryDocument>(`${config.collection}_game_libraries`));
    const server = createApi(repository, config.origins, () => db.command({ ping: 1 }), globalThis.undefined, auth, progress, library,
        async () => db.collection<YouTubeStoryReview>(`${config.collection}_content_review`).find({}, { projection: { _id: 0 } }).toArray(),
        async () => db.collection<CollectibleSourceReview>(`${config.collection}_collectible_review`).find({}, { projection: { _id: 0 } }).toArray(),
        async () => db.collection<StorySourceReview>(`${config.collection}_story_source_review`).find({}, { projection: { _id: 0 } }).toArray(),
        async () => db.collection<GearSourceReview>(`${config.collection}_gear_source_review`).find({}, { projection: { _id: 0 } }).toArray());
    server.on('error', () => {
        console.error('Middleware could not listen. Check MIDDLEWARE_PORT.');
        client.close().catch(error => console.error('Could not close MongoDB:', error));
        process.exitCode = 1;
    });
    server.listen(config.port, '127.0.0.1', () =>
        console.log(`Middleware ready at http://127.0.0.1:${config.port}`),
    );
    const stop = () => {
        server.close(() => {
            client
                .close()
                .then(() => process.exit(0))
                .catch(() => process.exit(1));
        });
        server.closeIdleConnections();
    };
    process.once('SIGINT', stop);
    process.once('SIGTERM', stop);
    process.on('message', (message) => {
        if (message === 'shutdown') {
            stop();
        }
    });
} catch {
    console.error(
        'Middleware startup failed. Check MongoDB availability, .env, and duplicate game names in the configured collection.',
    );
    await client.close();
    process.exitCode = 1;
}
