/** Prefer explicit notice labels. Only use details from the same dated block. */
export function nteSubtype(title: string, details = ''): string | undefined {
    if (/^Daily Activities$/i.test(title)) { return 'Daily'; }
    if (/^City Stamina$/i.test(title)) { return 'Weekly Task'; }
    if (/Circle Bounty/i.test(title)) { return 'Battle Pass'; }
    if (/^(?:New )?Limited S-Class Character(?: Rerun)?:/i.test(title)) { return 'Character Banner'; }
    if (/^(?:New )?Limited S-Class Arc(?: Rerun)?:/i.test(title)) { return 'Arc Banner'; }
    if (/\bFan Creation (?:Event|Contest)\b/i.test(title)) { return 'Fan Creation'; }
    if (/\bLogin Event\b/i.test(title)) { return 'Login'; }
    if (/\bOutfit\b.*\bShop\b/i.test(title)) { return 'Costume'; }
    if (/\bMystery Box Event\b/i.test(title)) { return 'Mystery Box'; }
    if (/\b(?:double (?:the )?rewards|2x efficiency)\b/i.test(details)) { return 'Farming'; }
    if (/\bclear challenge stages\b/i.test(details)) { return 'Combat'; }
    if (/\b(?:fishing spot|fishing level)\b/i.test(details)) { return 'Fishing'; }
    if (/\bprogress milestones\b/i.test(details)) { return 'Milestone'; }
    if (/\bdelivery truck\b/i.test(details)) { return 'Management'; }
    if (/\btake the wheel\b/i.test(details)) { return 'Racing'; }
    return globalThis.undefined;
}

export function nteClearable(subtype: string): boolean {
    return /^(Login|Character Banner|Arc Banner|Battle Pass|Costume|Fan Creation|Farming|Mystery Box)$/i.test(subtype);
}
