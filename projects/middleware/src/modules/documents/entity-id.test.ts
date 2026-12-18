import assert from "node:assert/strict";
import test from "node:test";
import { EntityType, generateId, isValidId } from "@common/workspace/entity-id";
import { sourceId } from "@common/workspace/source-id";

await test("entity IDs enforce exact categories and stable parser identities", () => {
    for (const type of Object.values(EntityType)) {
        const id = generateId(type);
        assert.ok(isValidId(type, id));
        assert.notEqual(generateId(type), id);
        const imported = sourceId(type, "source");
        assert.ok(isValidId(type, imported));
        assert.equal(sourceId(type, "source"), imported);
        assert.notEqual(sourceId(type, "other"), imported);
    }
    assert.equal(isValidId(EntityType.Achievement, generateId(EntityType.AchievementCategory)), false);
    assert.equal(isValidId(EntityType.Event, "event-123"), false);
});
