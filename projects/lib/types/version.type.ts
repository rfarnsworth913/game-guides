/**
 * Defines the structure of a version object.
 */
export type Version = {
    title: string;                                         // Title of the Version
    versionNumber?: number;                                // Version number
    releaseDate?: string | Date | null;                    // Release date
    url: string;                                           // URL to parsed patch notes for version
};
