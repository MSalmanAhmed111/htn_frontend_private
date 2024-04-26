import {z} from "zod";
import {claimProductType} from "@/lib/schema/products.ts";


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

export const claimMasterSchema=z.object({
    TRN_DATE:z.string(),
    TRN_NO:z.string(),
    CLAIMTYPE:z.string(),
    TRACKING_NUMBER:z.string(),
    COURIER_AGENT:z.string(),
    REMARKS:z.string()
})

export type saveClaimType={
    order_status:number;
    comp_code:string;
    master:z.infer<typeof claimMasterSchema>;
    details:claimProductType[];
}

export type claimTypesType={
    data:{
        code:string;
        name:string;
    }[]
}