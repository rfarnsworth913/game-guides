# Game Guides changelog

See the [entry template and release checklist](docs/operations/release-policy.md).

## Unreleased

### Added

- **Story guide** — Editors can link quest requirements to references, prerequisites, shared completion or inventory quantities. [e0560cb](https://github.com/rfarnsworth913/game-guides/commit/e0560cba9d1f308d382f5b0449f48d259bfe45c8)
- **Progress** — Shared quest headers update the linked objective across guest and signed-in workspaces. [3c8c153](https://github.com/rfarnsworth913/game-guides/commit/3c8c15325e569e05bb411e879af0a42a3cb93ce3)
- **Maintenance** — Preview content reference changes and compare player progress without writing to the database. [8aae9a5](https://github.com/rfarnsworth913/game-guides/commit/8aae9a5f649601c3ebc20436125cb60581cc2bc4)

- **Events** — Track individual objectives, including numbered login days, with progress saved per player. [91de5d3](https://github.com/rfarnsworth913/game-guides/commit/91de5d390be6735c81fff9136dc29bb32d39dacb)
- **Content Review** — Review weekly event proposals, edit titles and approve or dismiss selected objectives. [627fb92](https://github.com/rfarnsworth913/game-guides/commit/627fb926da7a093dc23fcd9c5690eea88528c60b)
- **Dashboard** — Check off individual objectives and plan around prerequisites, missed logins and daily workload. [e42b5ff](https://github.com/rfarnsworth913/game-guides/commit/e42b5ff5acf59d7226751166d7619dc584e39762)
- **Tests** — Verify dashboard objective progress after reload and support visible parser browser checks. [6bfb988](https://github.com/rfarnsworth913/game-guides/commit/6bfb9886a66ba4432bcab54cfd151c8d5e64c142)
- **Data parsers** — Flag skipped dates for editors and use system certificates for weekly source lookups. [048e4af](https://github.com/rfarnsworth913/game-guides/commit/048e4af6dbf3bf4365857c3f6bb511f5ea9e1dbd)
- **Artwork** — Added game banners, character artwork and icons for Endfield, Granblue Fantasy: Relink, Genshin Impact and Wuthering Waves. [45c095d](https://github.com/rfarnsworth913/game-guides/commit/45c095d47837fac5693c4087226b7eb387f4c074)
- **Events** — Event rows show subtype icons and support alternating two-week schedules. [fde4e68](https://github.com/rfarnsworth913/game-guides/commit/fde4e686dfb6001c42b8964137b23fd7d715d6ae) [3b021ce](https://github.com/rfarnsworth913/game-guides/commit/3b021ce97e5afff2539153f613aef9ead4087233)
- **Story guide** — Shared quest requirements, indented child quests and checklist grids make quest chains easier to follow. [c89d71d](https://github.com/rfarnsworth913/game-guides/commit/c89d71d0017b4616c23661a47623b174da1d1669) [e4d7d7e](https://github.com/rfarnsworth913/game-guides/commit/e4d7d7edfe8064fb12ad65a30343a5ebfccd457a)
- **Game editor** — Editors can give features game-specific aliases. [794ff7e](https://github.com/rfarnsworth913/game-guides/commit/794ff7e6f267e901867620d1c43f6372917e7e48)
- **Data parsers** — Added Silver Palace scheduling, Zenless Zone Zero achievement imports and more event subtype mappings. [2e9dd40](https://github.com/rfarnsworth913/game-guides/commit/2e9dd40843e6b9b1106b5566bb0105ec82563395) [6d89cdc](https://github.com/rfarnsworth913/game-guides/commit/6d89cdcb708f08391c36e5dd188850d0622fc818) [ee67643](https://github.com/rfarnsworth913/game-guides/commit/ee6764375a779220730335c150afb87e9229c08c)
- **Tooling** — Pull requests now include a changelog review prompt. CI checks the changelog format. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Changed

- **Sidebar** — Long game names wrap and navigation uses more compact spacing. [92f8e0b](https://github.com/rfarnsworth913/game-guides/commit/92f8e0b28fc8cb518d629129784adcd491c76232)
- **Maintenance** — Character and inventory helpers use narrower catalog types. Cookie authentication now lives in test helpers. [caae5fb](https://github.com/rfarnsworth913/game-guides/commit/caae5fb96de0793e300f9beb5899170bb8f04317)
- **Story guide** — Subsection links now use readable titles. Older bookmarks still work. [af17f95](https://github.com/rfarnsworth913/game-guides/commit/af17f95f844f7ce79a68acf57b8b07fc63b9c8af)
- **Inventory** — Each game now stores a material catalog separately from equipment and player quantities. Category order follows the editor list. [6f51c18](https://github.com/rfarnsworth913/game-guides/commit/6f51c18fb712633dad760f594bc153d23216c000)
- **Characters** — Goals follow current progression and optional targets. Use **Set Current to Target** to apply goals for the selected tab. Save the plan to keep the changes. [21d09b9](https://github.com/rfarnsworth913/game-guides/commit/21d09b9d59f23fa6b691c6c4d2e45542248a4b68)
- **Events** — Balanced scheduling allows a seven-day buffer for limited events. [6bdb507](https://github.com/rfarnsworth913/game-guides/commit/6bdb50741b27f0b6aaa97e5968660144d7a40eed)
- **Dashboards** — Game dashboards show story progress, tasks ordered by time remaining and highlighted deadlines for today. [2ce9359](https://github.com/rfarnsworth913/game-guides/commit/2ce93593c4bd9eac121048b27ee3e018a702f5af)
- **Story editor** — Templates share a layout and support one level of children beneath a quest. [b8fe286](https://github.com/rfarnsworth913/game-guides/commit/b8fe2866109f8312944dd40634a09d1afaa7d08e) [c89d71d](https://github.com/rfarnsworth913/game-guides/commit/c89d71d0017b4616c23661a47623b174da1d1669)
- **Data parsers** — Updated wiki sources and filtered unrelated discovery results. [ee67643](https://github.com/rfarnsworth913/game-guides/commit/ee6764375a779220730335c150afb87e9229c08c) [93945b2](https://github.com/rfarnsworth913/game-guides/commit/93945b2948b1a080ad24678bde5e2d87ce6e4735) [305202e](https://github.com/rfarnsworth913/game-guides/commit/305202ec9c814593c77fe62797b167f26b8f5a03) [805265c](https://github.com/rfarnsworth913/game-guides/commit/805265c6abf622542311841321aeb15c0a447758) [d3e3363](https://github.com/rfarnsworth913/game-guides/commit/d3e33636f38c663be73446e0e6c3b1187f69ea15)
- **Dependencies** — Updated Angular to 22.3.4, Angular CLI and Build to 22.3.2, and Auth0 Angular to 2.18.0. [#20](https://github.com/rfarnsworth913/game-guides/pull/20) [#21](https://github.com/rfarnsworth913/game-guides/pull/21) [419bed8](https://github.com/rfarnsworth913/game-guides/commit/419bed85c6ef0364245e38f8395aa6eac98d4609) [53093a9](https://github.com/rfarnsworth913/game-guides/commit/53093a96f0b65e906814eff8f9973f63d31c504c)
- **Tooling** — Updated GitHub Actions, eslint-plugin-jsdoc to 65.8.7, jsdom to 31.3.0 and Playwright to 1.66.1. [#16](https://github.com/rfarnsworth913/game-guides/pull/16) [#22](https://github.com/rfarnsworth913/game-guides/pull/22) [#24](https://github.com/rfarnsworth913/game-guides/pull/24) [#25](https://github.com/rfarnsworth913/game-guides/pull/25) [a2cd615](https://github.com/rfarnsworth913/game-guides/commit/a2cd6151cf0397533d73d74ef2b6adfe9e7ab808) [3420704](https://github.com/rfarnsworth913/game-guides/commit/342070415a95a89383d4b14be8a98e3645999fc5) [5ccd612](https://github.com/rfarnsworth913/game-guides/commit/5ccd612cd8548df830a14c1d0a0162ec3c593bd4) [5facf84](https://github.com/rfarnsworth913/game-guides/commit/5facf84155e47641a42aa7044dab1c63021eaa39)

### Fixed

- **Silver Palace** — Stop reading Brainstorm phases at the calendar footnote. [062532b](https://github.com/rfarnsworth913/game-guides/commit/062532b4355f84b445a809513c1f37a43e0ad13c)
- **Data parsers** — Continue objective discovery for saved games when another source fails. [43b4177](https://github.com/rfarnsworth913/game-guides/commit/43b4177cc8976779c8c82e01483e8b1ea97074b2)
- **Tests** — The category image test can now verify pending uploads across tabs with jsdom 31.3.0. [8691de3](https://github.com/rfarnsworth913/game-guides/commit/8691de304f5d16396a46e4bce6d6ba642735619a)

### Removed

- **Content review** — Removed the Honkai: Star Rail soundtrack page from the source list. [d0d4586](https://github.com/rfarnsworth913/game-guides/commit/d0d45863ceb4396615fee005cd1533f77c9daa97)
- **Characters** — Consolidated character records and retired custom character profiles and manual goal completion flags. [9cb1cdb](https://github.com/rfarnsworth913/game-guides/commit/9cb1cdba82add5ac8cd584f7f0f873eef0466f75) [21d09b9](https://github.com/rfarnsworth913/game-guides/commit/21d09b9d59f23fa6b691c6c4d2e45542248a4b68)

### Upgrade checks

- **Inventory** — Middleware backs up each affected game before converting its inventory at startup. If a material has multiple categories, choose one primary category before retrying. [6f51c18](https://github.com/rfarnsworth913/game-guides/commit/6f51c18fb712633dad760f594bc153d23216c000)
- **Before upgrading** — Back up the target database. Check character IDs, rank references, equipment assignments and skill levels against the game's catalog. [06a3abe](https://github.com/rfarnsworth913/game-guides/commit/06a3abe106d843838faadbae62d4250f5040f877) [9cb1cdb](https://github.com/rfarnsworth913/game-guides/commit/9cb1cdba82add5ac8cd584f7f0f873eef0466f75)
- **Migration** — Verify that saved character progress includes current experience and a skill list. Preserve existing experience and initialize missing experience to zero. [21d09b9](https://github.com/rfarnsworth913/game-guides/commit/21d09b9d59f23fa6b691c6c4d2e45542248a4b68)
- **Verification** — Reload a saved plan and verify its level, target, favorite and equipment. Check recurring event completion on the same account. [af64e7c](https://github.com/rfarnsworth913/game-guides/commit/af64e7cbcebdec9c48ee6d9b7555fd1ce44c4445) [3b021ce](https://github.com/rfarnsworth913/game-guides/commit/3b021ce97e5afff2539153f613aef9ead4087233)
- **Rollback** — Restore the matching database backup and application revision together. [3ddfe62](https://github.com/rfarnsworth913/game-guides/commit/3ddfe62b4e2f85e2a0d006e295a70efea232765b)

### References

- **Application** — [Changes since PR #15](https://github.com/rfarnsworth913/game-guides/pull/15) are detailed in [PR #23](https://github.com/rfarnsworth913/game-guides/pull/23). [f2cd28a](https://github.com/rfarnsworth913/game-guides/commit/f2cd28ad314250d82595d9ba74d03e96140595cd)

## 2026-11-26

### Added

- **Data parsers** — Added schema validation for data files before processing them in the data parser. [832f238](https://github.com/rfarnsworth913/game-guides/commit/832f23843a814526d854fbf692c45479b17ccbf1)
