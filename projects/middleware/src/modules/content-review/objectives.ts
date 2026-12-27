import type { ObjectiveBatch, ObjectiveDecision, ObjectiveReview } from '@lib/types/content-review.type';
import type { Event } from '@lib/types/events.type';
import { appendEventTasks } from '@common/events/event-task-import';
import { eventCollectionIssues } from '@common/events/event-catalog-validation';
import { ApiError } from '../../core/errors/app-error';

export type Inbox = {events: Event[]; batches: ObjectiveBatch[]; dismissed: string[]; revision: number};
const normalize = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[^\p{Letter}\p{Number}]/gu, '');

export function pendingObjectives(game: string, gameName: string, inbox: Inbox): ObjectiveReview[] {
    const now = new Date();
    return inbox.batches.flatMap(batch => {
        const event = inbox.events.find(item => item.id === batch.id && item.name === batch.name);
        if (!event) {return [];}
        const end = event.schedule.endDate;
        if (end && (typeof end === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(end)
            ? end < now.toLocaleDateString('sv-SE') : new Date(end) <= now)) {return [];}
        const rows = event.content?.rows ?? [];
        const tasks = batch.tasks.filter(({candidate}) => !inbox.dismissed.includes(event.id+'/'+candidate.id) &&
            !rows.some(row => row.id === candidate.id || normalize(row.content) === normalize(candidate.content)));
        return tasks.length ? [{...batch, game, gameName, tasks, revision:inbox.revision, existing:rows.map(row => row.content)}] : [];
    });
}

export function decideObjectives(inbox: Inbox, decision: ObjectiveDecision): Inbox {
    const batch = pendingObjectives(decision.game,'',inbox).find(item => item.id === decision.id);
    if (!batch || batch.capturedAt !== decision.capturedAt || decision.revision !== inbox.revision) {
        throw new ApiError(409,'The review changed. Refresh before saving.');
    }
    if (!['approve','reject','ignore'].includes(decision.action) || !Array.isArray(decision.rows) || !decision.rows.length ||
        decision.rows.some(row => typeof row?.id !== 'string' || typeof row.title !== 'string' || !row.title.trim() || row.title.length > 1000)) {
        throw new ApiError(400,'Select objectives with valid titles.');
    }
    const titles = new Map(decision.rows.map(row => [row.id,row.title.trim()]));
    const selected = batch.tasks.filter(task => titles.has(task.candidate.id));
    if (selected.length !== decision.rows.length) {throw new ApiError(409,'Unknown or duplicate objective. Refresh the review.');}
    const next = {...inbox, revision:inbox.revision+1, batches:inbox.batches.map(item => item.id !== batch.id ? item :
        {...item,tasks:item.tasks.filter(task => !titles.has(task.candidate.id))}).filter(item => item.tasks.length)};
    if (decision.action === 'reject') {
        next.dismissed = [...inbox.dismissed,...selected.map(task => batch.id+'/'+task.candidate.id)];
    }
    if (decision.action !== 'approve') {return next;}
    const drafts = selected.map(task => ({...task,candidate:{...task.candidate,content:titles.get(task.candidate.id)!}}));
    const unique = new Set([...batch.existing,...titles.values()].map(normalize));
    if (unique.size !== new Set(batch.existing.map(normalize)).size + titles.size) {throw new ApiError(400,'Duplicate objective title.');}
    try {
        next.events = inbox.events.map(event => event.id === batch.id ? appendEventTasks(event,drafts) : event);
    } catch {
        throw new ApiError(400,'Check objective details and approve related prerequisites together.');
    }
    if (eventCollectionIssues(next.events).length) {throw new ApiError(400,'Event validation failed.');}
    return next;
}
