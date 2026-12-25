import type { InventoryProgress } from '@lib/types/inventory-progress.type';
import type { Entry } from '@lib/types/workspace.type';

export function inventoryQuantityEdits(entries: Entry[], game: string, changes: Record<string, number>): Entry[] {
    const updates: InventoryProgress[] = Object.entries(changes).map(([materialId,quantity])=>({materialId,quantity}));
    if (!updates.length || !updates.every(({materialId, quantity}) => {
        const item = entries.find(entry => entry.game === game && entry.id === materialId && entry.kind === 'inventory');
        return !!item && Number.isSafeInteger(quantity) && quantity >= 0 && quantity <= (item.maxStack ?? 1e9);
    })) {throw new Error("Enter whole quantities between zero and each item's stack limit.");}
    return entries.map(entry => entry.game === game && entry.kind === 'inventory' && Object.hasOwn(changes, entry.id) ? { ...entry, quantity: changes[entry.id] } : entry);
}
