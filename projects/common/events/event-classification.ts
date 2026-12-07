import type { EventClassification } from '@lib/types/events.type';

/** Explicit editor-approved naming rules; unrelated titles and games retain their classification. */
export function classifyGameEvent(game: string, name: string, classification: EventClassification): EventClassification {
    if (game === 'endfield' && /^AIC Support\b/i.test(name.trim())) {
        return { ...classification, subType: 'AIC Production' };
    }
    return classification;
}
