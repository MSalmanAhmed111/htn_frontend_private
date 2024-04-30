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

export type  claimDetailsProductsType= {
    ID: number;
    TRN_NO: string;
    PRODUCT: string;
    BATCHNO: string;
    CLAIM_COMP_CODE: any; // You might want to specify the correct type here if possible
    EXPIRYDATE: string;
    ORD_QTY: string;
    MSTR_CRTN: any; // You might want to specify the correct type here if possible
    PACK_SIZE: any; // You might want to specify the correct type here if possible
    RATE: string;
    VALUE: string;
    APP_CLAIM_PRICE: string;
    APP_CLAIM_QTY: string;
    APP_CLAIM_VALUE: string;
    REJ_CLAIM_QTY: string;
    REJ_CLAIM_VALUE: string;
    INVOICE_NO: any; // You might want to specify the correct type here if possible
    REMARKS: string;
    TOT_QTY: string;
    TOT_VALUE: string;
    TOT_APPCLAIM_QTY: string;
    TOT_APPCLAIM_VALUE: string;
    TOT_REJCLAIM_QTY: any; // You might want to specify the correct type here if possible
    TOT_REKCLAIM_VALUE: string;
    CREATED_BY: string;
    CREATED_DATE: string;
    MODIFIED_BY: string;
    MODIFIED_DATE: string;
    COMP_CODE: string;
    ACT_BATCHNO: any; // You might want to specify the correct type here if possible
    ACT_EXPIRYDATE: any; // You might want to specify the correct type here if possible
    CLAIM_DETAIL_NO: string;
}

export type claimMasterDetailType= {
    TRN_NO: number;
    TRN_DATE: string;
    COMP_CODE: string;
    DIST: string;
    CLAIMTYPE: any; // You might want to specify the correct type here if possible
    REMARKS: string;
    POST: any; // You might want to specify the correct type here if possible
    IS_DOWNLOAD: string;
    CREATED_BY: string;
    CREATED_DATE: string;
    MODIFIED_BY: string;
    MODIFIED_DATE: string;
    SO_GENERATE: any; // You might want to specify the correct type here if possible
    SO_GEN_DATE: any; // You might want to specify the correct type here if possible
    SO_PO: any; // You might want to specify the correct type here if possible
    CONFIRM: any; // You might want to specify the correct type here if possible
    CANCEL: any; // You might want to specify the correct type here if possible
    CANCEL_DATE: any; // You might want to specify the correct type here if possible
    IS_DOWNLOAD2: any; // You might want to specify the correct type here if possible
    CONFIRM_WH: string;
    CLAIM_ORDER_NO: string;
    TRANSFERED_DISTRIBUTOR_NAME: any; // You might want to specify the correct type here if possible
    COURIER_AGENT: any; // You might want to specify the correct type here if possible
    TRACKING_NUMBER: any; // You might want to specify the correct type here if possible
    REF_INT_NUMBER: any; // You might want to specify the correct type here if possible
    EMAIL: any; // You might want to specify the correct type here if possible
}

export type claimDetailsApiResponse ={
    data: {
        master:claimMasterDetailType;
        detail:claimDetailsProductsType[];
    };
    statusCode: number;
    statusDescription: string;
}