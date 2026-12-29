import { zzzNeedsSubtype } from '@common/events/zzz-classification';

export function label(value: string): string {
    const text = value.replace(/\[\]$/, '').trim().replace(/ Events?$/i, '');
    if (zzzNeedsSubtype(text)) { return ''; }
    if (/^Check-In$/i.test(text)) { return 'Login'; }
    if (/^Audition Stage$/i.test(text)) { return 'Character Trial'; }
    return text;
}

export function zzzSourceSubtype(value: string): string | undefined {
    const labels = new Set(value.split(/[,;\n]/).map(label).filter(Boolean));
    return labels.size === 1 ? [...labels][0] : globalThis.undefined;
}
