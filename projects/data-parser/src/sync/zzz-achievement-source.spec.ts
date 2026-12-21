import type { AchievementCategory } from "@lib/types/achievements.type";
import { expect, it, vi } from "vitest";
import { ZZZ_ACHIEVEMENT_SOURCE } from "@lib/constants/achievement-sources.constants";
import { syncAchievements } from "./achievement-source";
import type { SourcePage } from "./types";

const url = "https://zenless-zone-zero.fandom.com/wiki/Agent_Trust";
const cell = (text: string, target = "") => ({ text, links: target ? [{ text, title: text, url: target }] : [] });
const index: SourcePage = {
    url: ZZZ_ACHIEVEMENT_SOURCE, title: "Achievement", text: "", links: [],
    tables: [{ heading: "Achievement Groups[]", headers: ["", "1", "5"],
        rows: [[cell("Agent Trust", url), cell("1"), cell("5"), cell("Story")]] }]
};
const page: SourcePage = {
    url, title: "Agent Trust", text: "Total\nAchievements\n2", links: [],
    tables: [{ heading: "Achievement List[]", headers: ["", "Achievement", "Description", "Requirements", "Reward", "Version", ""],
        rows: ["First", "Second"].map(name => [
            cell(""), cell(name, url + "#" + name), cell("Gain trust"), cell("Meet Anby"), cell("Title: Friend"), cell("1.0"), cell("5")
        ]) }]
};
const version = { title: "3.4", releaseDate: "2026-12-01", url: url + "/Version" };
const now = new Date("2026-12-13");
it("uses the ZZZ group total when the index lags and checkpoints the released patch", async () => {
    const read = vi.fn(async (target: string) => target === index.url ? index : page);
    const save = vi.fn<(categories: AchievementCategory[], key: string) => Promise<void>>().mockResolvedValue(globalThis.undefined);
    await syncAchievements("zzz", version, now, { read, save });
    const [categories, key] = save.mock.calls[0];
    expect(categories[0].achievements).toHaveLength(2);
    expect(categories[0].achievements[0]).toMatchObject({
        version: "1.0", requirements: ["Meet Anby"], rewards: [{ name: "Polychrome", amount: 5 }, { name: "Title: Friend" }]
    });
    await syncAchievements("zzz", version, now, { read, save, previous: async () => key });
    expect(read).toHaveBeenCalledTimes(2);
    expect(save).toHaveBeenCalledTimes(1);
});
it("does not checkpoint an incomplete ZZZ group", async () => {
    const save = vi.fn();
    const read = async (target: string) => target === index.url ? index : { ...page, text: "Total Achievements 3" };
    await expect(syncAchievements("zzz", version, now, { read, save })).rejects.toThrow("expected 3");
    expect(save).not.toHaveBeenCalled();
});
it("rejects an incomplete group index before reading group pages", async () => {
    const read = vi.fn(async () => ({ ...index, text: "There are 21 Achievement Groups:" }));
    await expect(syncAchievements("zzz", version, now, { read })).rejects.toThrow("Incomplete achievement group index");
    expect(read).toHaveBeenCalledTimes(1);
});
