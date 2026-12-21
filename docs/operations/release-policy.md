# Changelog and release checklist

[CHANGELOG.md](../../CHANGELOG.md) is the shared history for the application, parsers, data and tooling.

## Recording a change

1. Add a bullet under **Unreleased** in the same pull request as the change. For automated updates, the maintainer can group related PRs in one follow-up.
2. Use a specific area or game name. Describe the effect in one short bullet. Link the issue or PR when available.
3. Keep internal work under **Tooling**, **Dependencies** or **Tests**. Leave out private data, credentials and internal paths.
4. Run `npm run changelog:check`. The PR reviewer checks accuracy, duplicate entries and any action required from players or operators.

## Copyable template

Use only the sections with entries, in this order. Replace the examples before publishing.

```md
## Unreleased

### Added

- **Story guide** — Players can expand a quest to view its treasure checklist.

### Changed

- **Events** — Today's tasks are sorted by time remaining.

### Fixed

- **Editor** — Switching tabs preserves pending image uploads.

### Deprecated

- **API** — The old field is supported until the next major release. Use its replacement for new integrations.

### Removed

- **Characters** — Goal completion is now calculated automatically.

### Security

- **Accounts** — Existing sessions expire on upgrade. Sign in again to continue.

### Upgrade checks

- **Migration** — Describe prerequisites, backups and migration steps.
- **Verification** — Describe how to confirm the upgrade worked.
- **Rollback** — Describe how to restore the previous state.

### References

- **Release** — [PR #23](https://github.com/rfarnsworth913/game-guides/pull/23)
```

## Publishing a release

- The release maintainer reviews the entries against the changes being shipped. Keep pending work under **Unreleased**.
- Move shipped entries into a new section directly below **Unreleased**. Use `## YYYY-MM-DD` or `## YYYY-MM-DD (v1.2.3)` when a release tag exists. Use the actual release date and application version. Game patch numbers belong in individual entries.
- Keep releases newest first. Use distinct version tags for multiple releases on one day. Leave **Unreleased** empty when nothing is pending.
- Run the format check and use the reviewed section for GitHub release notes.
