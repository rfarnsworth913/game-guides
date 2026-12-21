import { EntityType } from "@common/workspace/entity-id";
import { sourceId } from "@common/workspace/source-id";

const key = (value: string) => value.normalize("NFKC").trim().replace(/\s+/g, " ")
    .toLowerCase();

/** Portable deterministic identity; occurrence dates deliberately do not participate. */
export function eventDefinitionId (game: string, name: string, url: string): string {
    let hash = 0xcbf29ce484222325n;
    for (const char of `${game}\n${key(name)}\n${url.trim()}`) { hash = BigInt.asUintN(64, hash * 0x100000001b3n + BigInt(char.codePointAt(0)!)); }
    return sourceId(EntityType.Event, `event-${hash.toString(16).padStart(16, "0")}`);
}
