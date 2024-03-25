
import {errorType} from "@/lib/types";
export function viewError(err: errorType) {
    if (Array.isArray(err.message)) {
        return err.message[0];
    } else {
        return err.message;
    }
}
