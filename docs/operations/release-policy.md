# Changelog and release checklist

[CHANGELOG.md](../../CHANGELOG.md) is the shared history for the application, parsers, data and tooling.

## Recording a change

1. Add a bullet under **Unreleased** in the same pull request as the change. For automated updates, the maintainer can group related PRs in one follow-up.
2. Use a specific area or game name. Describe the effect in one short bullet. End each bullet with a GitHub commit link. Include one link per contributing change, in the order described. Put optional issue or PR links first.
3. Keep internal work under **Tooling**, **Dependencies** or **Tests**. Leave out private data, credentials and internal paths.
4. Run `npm run changelog:check`. The PR reviewer checks accuracy, duplicate entries and any action required from players or operators.

Commit the implementation first. Use `git rev-parse HEAD` for the full SHA and its first seven characters for the link label. Add the note in a follow-up commit before merging. If you squash or rebase, check the links against the final history.

## Copyable template

Use only the sections with entries, in this order. Replace the examples and sample commit links before publishing.

```md
## Unreleased

### Added

- **Story guide** — Players can expand a quest to view its treasure checklist. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Changed

- **Events** — Today's tasks are sorted by time remaining. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Fixed

- **Editor** — Switching tabs preserves pending image uploads. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Deprecated

- **API** — The old field is supported until the next major release. Use its replacement for new integrations. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Removed

- **Characters** — Goal completion is now calculated automatically. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Security

- **Accounts** — Existing sessions expire on upgrade. Sign in again to continue. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### Upgrade checks

- **Migration** — Describe prerequisites, backups and migration steps. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)
- **Verification** — Describe how to confirm the upgrade worked. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)
- **Rollback** — Describe how to restore the previous state. [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)

### References

- **Release** — [PR #23](https://github.com/rfarnsworth913/game-guides/pull/23) [1eefad3](https://github.com/rfarnsworth913/game-guides/commit/1eefad364023eccb0e339b1b05847195b58673eb)
```

## Publishing a release

- The release maintainer reviews the entries against the changes being shipped. Keep pending work under **Unreleased**.
- Move shipped entries into a new section directly below **Unreleased**. Use `## YYYY-MM-DD` or `## YYYY-MM-DD (v1.2.3)` when a release tag exists. Use the actual release date and application version. Game patch numbers belong in individual entries.
- Keep releases newest first. Use distinct version tags for multiple releases on one day. Leave **Unreleased** empty when nothing is pending.
- Run the format check and use the reviewed section for GitHub release notes.
