import type { Kind } from './workspace.type';

export type ContentTarget = {
    game: string;
    kind: Kind;
    id: string;
    child?: { kind: 'row' | 'mainQuest'; id: string };
};

export type ContentReference =
    | { relationship: 'reference' | 'prerequisite' | 'sharedCompletion'; target: ContentTarget; amount?: never }
    | { relationship: 'quantity'; target: ContentTarget & { kind: 'inventory'; child?: never }; amount: number };
