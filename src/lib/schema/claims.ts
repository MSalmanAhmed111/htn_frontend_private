import {z} from "zod";


export const claimsSearchSchema=z.object({
    comp_code:z.string(),
    order_type:z.string(),
    order_status:z.string(),
    date_to:z.string(),
    date_from:z.string()
})

export type claimSearchType = {
    EMAIL: null | string;
    TRN_DATE: string;
    TRN_NO: string;
    SO_PO: string;
    IS_DOWNLOAD: "Y";
    CLAIM_ORDER_NO: string;
    NAME: string;
    ORD_QTY: string;
    VALUE: string;
    APP_CLAIM_QTY: string;
    APP_CLAIM_VALUE: string;
    REJ_CLAIM_QTY: string;
    REJ_CLAIM_VALUE: string;
};

export type claimSearchApiResponse = {
    data: claimSearchType[];
};