import { EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';

/** Review hints only. Automatic title mappings require a separate editor-approved rule. */
export function eventClassificationIssues(event: Event, game?: string): string[] {
    const issues: string[] = [];
    const subtype = event.classification.subType?.trim().toLowerCase();
    if (game === 'zzz' && event.name === 'Errands' && subtype === 'daily') { return issues; }
    if (game === 'wuwa' && ((event.name === 'Daily Activities' && subtype === 'daily') ||
        (event.name === 'Weekly Challenge' && subtype === 'weekly'))) { return issues; }
    if (game === 'nte' && event.source === 'parser' && (subtype === 'management' || subtype === 'racing')) {
        issues.push('Subtype inferred from the event description. Confirm the activity in the official notice.');
    }
    if (game === 'nte' && event.name === 'Daily Activities' && subtype === 'daily') { return issues; }
    if (event.classification.type === EventType.Activity && !subtype) {
        issues.push('Generic Activity classification: verify the main type and add a descriptive subtype if applicable.');
    }
    if (subtype && !(game === 'hsr' && event.name === 'Daily Training' && subtype === 'daily') && ['temporary', 'permanent', 'limited', 'limited-time', 'daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly', 'custom'].includes(subtype)) {
        issues.push(`Subtype '${subtype}' describes availability or recurrence. Verify the main type and replace it with a descriptive subtype, or remove it.`);
    }
    return issues;
}
