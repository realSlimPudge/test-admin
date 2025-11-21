export type Publication = {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
    views: number;
    userId: number;
};

export type PublicationsResponse = {
    posts: Publication[];
    total: number;
    skip: number;
    limit: number;
};
