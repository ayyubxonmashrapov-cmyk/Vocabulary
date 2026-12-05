export type Finder = {
    findUnique(args: { where: any }): PromiseLike<unknown>;
};