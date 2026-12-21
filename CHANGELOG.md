# Game Guides changelog

See the [entry template and release checklist](docs/operations/release-policy.md).

## Unreleased

### Added

- **Events** — Event rows show subtype icons and support alternating two-week schedules.
- **Story guide** — Shared quest requirements, indented child quests and checklist grids make quest chains easier to follow.
- **Game editor** — Editors can give features game-specific aliases.
- **Data parsers** — Added Silver Palace scheduling, Zenless Zone Zero achievement imports and more event subtype mappings.
- **Tooling** — Pull requests now include a changelog review prompt. CI checks the changelog format.

### Changed

- **Characters** — Goals follow current progression and optional targets. Use **Set Current to Target** to apply goals for the selected tab. Save the plan to keep the changes.
- **Events** — Balanced scheduling allows a seven-day buffer for limited events.
- **Dashboards** — Game dashboards show story progress, tasks ordered by time remaining and highlighted deadlines for today.
- **Story editor** — Templates share a layout and support one level of children beneath a quest.
- **Data parsers** — Updated wiki sources and filtered unrelated discovery results.
- **Dependencies** — Updated Angular to 22.3.4, Angular CLI and Build to 22.3.2, and Auth0 Angular to 2.18.0. [#20](https://github.com/rfarnsworth913/game-guides/pull/20) [#21](https://github.com/rfarnsworth913/game-guides/pull/21)
- **Tooling** — Updated GitHub Actions, eslint-plugin-jsdoc to 65.8.7, jsdom to 31.3.0 and Playwright to 1.66.1. [#16](https://github.com/rfarnsworth913/game-guides/pull/16) [#22](https://github.com/rfarnsworth913/game-guides/pull/22) [#24](https://github.com/rfarnsworth913/game-guides/pull/24) [#25](https://github.com/rfarnsworth913/game-guides/pull/25)

### Fixed

- **Tests** — The category image test can now verify pending uploads across tabs with jsdom 31.3.0.

### Removed

- **Characters** — Consolidated character records and retired custom character profiles and manual goal completion flags.

### Upgrade checks

- **Before upgrading** — Back up the target database. Check character IDs, rank references, equipment assignments and skill levels against the game's catalog.
- **Migration** — Verify that saved character progress includes current experience and a skill list. Preserve existing experience and initialize missing experience to zero.
- **Verification** — Reload a saved plan and verify its level, target, favorite and equipment. Check recurring event completion on the same account.
- **Rollback** — Restore the matching database backup and application revision together.

### References

- **Application** — [Changes since PR #15](https://github.com/rfarnsworth913/game-guides/pull/15) are detailed in [PR #23](https://github.com/rfarnsworth913/game-guides/pull/23).

## 2026-11-26

### Added

- **Data parsers** — Added schema validation for data files before processing them in the data parser.
