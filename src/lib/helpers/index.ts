export function viewError(err: string | string[]) {
    if (Array.isArray(err)) {
        return err[0];
    } else {
        return err;
    }
}