import type * as mongoDB from "mongodb";


export type RootDocument = {
    _id: mongoDB.ObjectId;
    name: string;
    [key: string]: unknown;
};
