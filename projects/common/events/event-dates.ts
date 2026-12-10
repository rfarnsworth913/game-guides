/** Date-only tasks use the viewer's calendar day, ending at 23:59. Explicit timestamps stay absolute. */
export function eventBoundary(value: string | Date | null | undefined, end = false): Date | null {
    if (!value) {return null;}
    if (value instanceof Date) { return Number.isFinite(value.getTime()) ? value : null; }
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        const [year, month, day] = value.split('-').map(Number);
        const calendar = new Date(Date.UTC(year, month - 1, day));
        if (calendar.getUTCFullYear() !== year || calendar.getUTCMonth() !== month - 1 || calendar.getUTCDate() !== day) {return null;}
        return new Date(year, month - 1, day, end ? 23 : 0, end ? 59 : 0);
    }
    if (!/^\d{4}-\d{2}-\d{2}T/.test(value) || !/(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {return null;}
    const date = new Date(value);
    return Number.isFinite(date.getTime()) ? date : null;
}
