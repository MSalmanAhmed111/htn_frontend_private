import {z} from "zod";

export const specialOrderSearchSchema=z.object({
    comp_code:z.string(),
    dist_code:z.string(),
    order_status:z.string()
})


export type specialOrderMasterType = {
    DOCNO: string;
    DIST: string;
    TRN_DATE: string;
    CONFIRM:string;
    CONFIRM_DATE:string|null;
    PAYMENT_CONFIRM_DATE:string|null;
    so_po: null | string;
    NAME: string;
    APP_QTY: number;
    APP_VALUE: number;
    APP_PRICE: number;
};

export type fetchAlLSpecialOrdersApiResponse = {
    data: specialOrderMasterType[];
    statusCode: number;
    statusDescription: string;
};

export type specialProductsType = {
    COMP_CODE: string | undefined;
    DIST: string | undefined;
    YEAR: number;
    MON: string;
    CLAIM_COMP_CODE: string;
    SEQ_ID: number;
    PRODUCT: string;
    MSTR_CRTN: string;
    PACK_SIZE: string;
    RATE: number|string;
    ORD_QTY: number;
    VALUE: number|string;
    DSIT_ORDR_VALUE: number;
    DIST_ORDR_QTY: number;
    SALESTAXPER: number|string;
    ADDSURC: number|string;
    TOT_QTY: number;
    TOT_VALUE: number|string;
    TOT_APPCLAIM_QTY: number;
    TOT_APPCLAIM_VALUE: number;
    TOT_REJCLAIM_QTY: number;
    TOT_REKCLAIM_VALUE: number;
    CREATED_BY: string;
    CREATED_DATE: Date;
    MODIFIED_BY: string;
    MODIFIED_DATE: Date;
    TRN_DATE: Date;
    DOCNO: number;
    PRODUCT_NAME: string;
    ADV_TAX_PER: number;
    ADV_TAX_AMOUNT: number;
};
export type mutatedSpecialProductsType={
    data:specialProductsType[];
}