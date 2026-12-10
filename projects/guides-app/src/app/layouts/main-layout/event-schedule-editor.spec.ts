import { eventFixture } from '@common/testing/event-fixture';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { CatalogEntry } from '@lib/types/workspace.type';
import { expect, it } from 'vitest';
import { Workspace } from './workspace';
import { eventCatalogProjection } from '@common/events/event-definition';
import { fromCatalog } from '@common/workspace/workspace';

it('configures automatic clocks from the game defaults and removes incompatible reset fields', () => {
    const event = eventFixture('Event', { startDate: '2026-12-01', endDate: '2026-12-31', recurrence: 'none' as EventRecurrence }, { id: 'event', classification: { type: 'activity' as EventType, availability: 'limited' as EventAvailability } });
    const editor = fromCatalog(eventCatalogProjection(event, 'hsr', 0) as CatalogEntry);
    const workspace = { editor, store: { entries: () => [editor] } } as unknown as Workspace;
    Workspace.prototype.setEventRecurrence.call(workspace, EventRecurrence.Weekly);
    expect(editor.eventDefinition?.schedule).toMatchObject({ resetDayOfWeek: 1, resetClock: { hour: 4, utcOffset: -300 } });
    expect(Workspace.prototype.eventEditorIssues.call(workspace)).toEqual([]);
    Workspace.prototype.setEventResetClock.call(workspace, false);
    expect(editor.eventDefinition?.schedule.resetClock).toBeDefined();
    Workspace.prototype.setEventRecurrence.call(workspace, EventRecurrence.Monthly);
    expect(editor.eventDefinition?.schedule.resetDayOfWeek).toBeUndefined();
    expect(editor.eventDefinition?.schedule.resetDayOfMonth).toBe(1);
    Workspace.prototype.setEventRecurrence.call(workspace, EventRecurrence.None);
    expect(editor.eventDefinition?.schedule.resetClock).toBeUndefined();
    expect(editor.eventDefinition?.schedule.resetDayOfMonth).toBeUndefined();
    Workspace.prototype.setEventRecurrence.call(workspace, EventRecurrence.Custom);
    editor.eventDefinition!.schedule.startDate = null;
    expect(Workspace.prototype.eventEditorIssues.call(workspace).join(' ')).toContain('explicit start and end dates');
});
