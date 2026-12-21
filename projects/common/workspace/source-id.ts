import { createHash } from "node:crypto";
import { EntityType } from "@common/workspace/entity-id";

/** UUIDv8 using a domain-separated SHA-256 digest. Source keys survive parser reruns. */
export function sourceId (type: EntityType, key: string): string {
    const bytes = createHash("sha256").update(`${type}/${key}`).digest();
    bytes[6] = 128 + bytes[6] % 16;
    bytes[8] = 128 + bytes[8] % 64;
    const hex = bytes.toString("hex");
    return [type, hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20, 32)].join("-");
}
