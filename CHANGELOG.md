# Game Guides changelog

## Unreleased

Changes since [PR #15](https://github.com/rfarnsworth913/game-guides/pull/15) are tracked in [PR #23](https://github.com/rfarnsworth913/game-guides/pull/23).

### Player changes

- Character goals now follow current progression and optional targets. Use **Set Current to Target** to apply goals for the selected tab. Save the plan to keep the changes.
- Balanced scheduling allows a seven-day buffer for limited events. Event rows show subtype icons and support alternating two-week schedules.
- Game dashboards show story progress, tasks ordered by time remaining, and highlighted deadlines for today.
- Story guides show shared quest requirements and indented child quests and checklist grids.

### Editor and parser changes

- Story editors share a layout and support one level of children beneath a quest. Game features support aliases.
- Added Silver Palace scheduling, Zenless Zone Zero achievement imports, and more event subtype mappings. Updated wiki sources and filtered unrelated discovery results.
- Consolidated character records and retired custom character profiles and manual goal completion flags.

### Upgrade checks

- Back up the target database before changing stored records. Check character IDs, rank references, equipment assignments and skill levels against the target game's catalog.
- Verify that saved character progress includes current experience and a skill list. Preserve existing experience values and initialize missing experience to zero.
- After upgrading, reload a saved plan and verify its level, target, favorite and equipment. Check recurring event completion against the same account.
- For rollback, restore the matching database backup and application revision together.
