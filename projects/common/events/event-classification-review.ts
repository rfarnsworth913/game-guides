import { EventType } from '@lib/enums/event-types.enum';
import type { Event } from '@lib/types/events.type';

/** Review hints only. Automatic title mappings require a separate editor-approved rule. */
export function eventClassificationIssues(event: Event): string[] {
    const issues: string[] = [];
    const subtype = event.classification.subType?.trim().toLowerCase();
    if (event.classification.type === EventType.Activity && !subtype) {
        issues.push('Generic Activity classification: verify the main type and add a descriptive subtype if applicable.');
    }
    if (subtype && ['temporary', 'permanent', 'limited', 'limited-time', 'daily', 'weekly', 'weekly-linked', 'biweekly', 'monthly', 'custom'].includes(subtype)) {
        issues.push(`Subtype '${subtype}' describes availability or recurrence. Verify the main type and replace it with a descriptive subtype, or remove it.`);
    }
    return issues;
}
