/** Canonical contentType values for event objectives. */
export enum EventTaskCategory {
    Story = "Story",
    Limited = "Limited",
    Stage = "Stage",
    LimitedMission = "Limited Mission",
    Login = "Login",
    CharacterTrial = "Character Trial",
    Permanent = "Permanent",
    Other = "Other"
}

export enum EventType {
    Activity = "activity",
    Banner = "banner",
    BattlePass = "battle-pass",
    Combat = "combat",
    EndGame = "end-game",
    Shop = "shop",
    Story = "story"
}

export enum EventRecurrence {
    Daily = "daily",
    Weekly = "weekly",
    Biweekly = "biweekly",
    WeeklyLinked = "weekly-linked",
    Monthly = "monthly",
    None = "none",
    Custom = "custom"
}

export enum EventAvailability {
    Limited = "limited",
    Permanent = "permanent"
}
