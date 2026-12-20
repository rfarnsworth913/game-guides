import { eventScheduleIssues } from '@common/events/event-schedule-validation';
import { eventClassificationIssues } from '@common/events/event-classification-review';
import type { ContentReviewData } from '@lib/types/content-review.type';
import { EventAvailability, EventRecurrence, EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';

type EventCatalog = { id: string; name: string; events: unknown };


/** Derived from the current catalog on every editor review; resolved issues disappear automatically. */
export function withEventClassificationReviews(data: ContentReviewData, games: readonly EventCatalog[], now = new Date()): ContentReviewData {
    const result = { ...data, games: [...data.games], items: data.items.filter(item => !item.id.startsWith('event-classification:')) };
    for (const game of games) {
        if (!result.games.some(item => item.id === game.id)) { result.games.push({ id: game.id, name: game.name }); }
        for (const [index, input] of (Array.isArray(game.events) ? game.events as unknown[] : []).entries()) {
            if (!input || typeof input !== 'object' || Array.isArray(input)) { continue; }
            const event = input as Partial<Event>;
            const classification = event.classification;
            const valid = !!classification && Object.values(EventType).includes(classification.type)
                && Object.values(EventAvailability).includes(classification.availability)
                && (classification.subType === globalThis.undefined || typeof classification.subType === 'string')
                && !!event.schedule && Object.values(EventRecurrence).includes(event.schedule.recurrence);
            const issues = [...(valid ? eventClassificationIssues(event as Event, game.id) : ['Missing or invalid event classification/recurrence. Review the source and repair the definition.']), ...eventScheduleIssues(event.schedule)];
            if (!issues.length) { continue; }
            result.items.push({
                id: `event-classification:${game.id}:${event.id ?? index}`, gameId: game.id, gameName: game.name,
                title: event.name || `Event ${index + 1}`, url: event.url || `/games/${game.id}/events`, sourceUrl: `/games/${game.id}/events`, system: 'catalog',
                category: 'Events / Classification', status: 'needs-review', capturedAt: now.toISOString(),
                detail: `Current type: ${classification?.type ?? 'missing'}; subtype: ${classification?.subType || 'none'}; availability: ${classification?.availability ?? 'missing'}; recurrence: ${event.schedule?.recurrence ?? 'missing'}. ${issues.join(' ')} Review the source before changing classification.`,
            });
        }
    }
    return { ...result, available: result.available || games.length > 0 };
}
