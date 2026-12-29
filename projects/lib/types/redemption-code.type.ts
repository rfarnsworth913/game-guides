export type RedemptionCode = {
    id: string;
    game: string;
    code: string;
    region: string;
    rewards: string;
    sourceUrl: string;
    redemptionUrl?: string;
    expiresAt?: string;
    status: 'active' | 'expired' | 'unverified';
};
