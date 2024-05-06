import {z} from "zod";
import {specialOrderMasterType, specialProductsType} from "@/lib/schema/special-order.ts";
export type proposedOrderType = {
    COMP_CODE: string;
    DIST: string;
    YEAR: string;
    MON: string;
    SEQ_ID: string;
    TRN_DATE: string;
    REMARKS: null | string;
    POST: null | string;
    IS_DOWNLOAD: 'N' | 'Y';
    IS_CREDIT: null | string;
    CREATED_BY: null | string;
    CREATED_DATE: null | string;
    MODIFIED_BY: null | string;
    MODIFIED_DATE: null | string;
    SO_GENERATE: null | string;
    SO_GEN_DATE: null | string;
    SO_PO: null | string;
    CANCEL: null | string;
    PAYMENT_CONFIRM_DATE:string|null;
    CANCEL_DATE: null | string;
    DOCNO: null | string;
    DUE_DATE: null | string;
    CONFIRM_DATE: null | string;
};

export type fetchAllProposedOrdersApiResponse = {
    data: proposedOrderType[];
    statusCode: number;
    statusDescription: string;
};

export const orderSearchSchema=z.object({
    comp_code:z.string(),
    dist_code:z.string(),
    distributor_data:z.array(z.any()),
    docstatus:z.string(),
    userType:z.string(),
    mon:z.string(),
    year:z.string()
})

export type orderProductsType= {
    COMP_CODE: string;
    DIST: string;
    YEAR: string;
    MON: string;
    SEQ_ID: string;
    PRODUCT: string;
    ORD_QTY: string;
    MSTR_CRTN: string;
    PACK_SIZE: string;
    RATE: string;
    VALUE: string;
    DSIT_ORDR_VALUE: string;
    DIST_ORDR_QTY: string;
    TOT_QTY: string;
    TOT_VALUE: string;
    CREATED_BY: string;
    CREATED_DATE: string;
    MODIFIED_BY: string;
    MODIFIED_DATE: string;
    AVAIL_STATUS: string;
    PACK_STATUS: string;
    SALESTAXPER: string;
    ADDSURC: string;
    ADV_TAX_PER: string;
    ADV_TAX_AMOUNT: string;
    NAME: string;
    CODE: string;
    DP: string;
    PRINCIPAL: string;
    TEAM: string;
    CATEGORY: string;
    PRODUCT_TYPE: string;
    TP: string;
    OLDPRICE: string;
    DISCONTINUED: string;
    NEWFLAG: string;
    PRDSHORTNAME: string | null;
    PROD_CLS_CODE: number;
    COMMENTS: string | null;
    UNIT: string | null;
    MRP: string;
    SUB_PROD_CLS_CODE: number;
    SPRDPACK: string | null;
    SPRDIL: string | null;
    SPRDHV: string | null;
    SPRDCODE: string | null;
    RPRDHV: string | null;
    RPRDCODE: string | null;
    NON_PROMO: string | null;
    NL2005: string | null;
    RPRDPACK: string | null;
    RPRDIL: string | null;
    IS_UPLOAD: string;
    CLAIM_COMP_CODE: string;
    ADV_TAX: string;
    ADVTAX_F: string;
    ADVTAX_NF: string;
    COMP_SHT_DESC: string;
    COMP_DESC: string;
    DISPLAY_ORDER: string;
    sls_tx_prcnt: string;
    add_surc_prcnt: string;
}

export type fetchOrderProductsApiResponse= {
    statusCode: number;
    statusDescription: string;
    master:proposedOrderType;
    data: orderProductsType[];
}
export type fetchSpecialOrderProductsApiResponse= {
    statusCode: number;
    statusDescription: string;
    master:specialOrderMasterType;
    data: specialProductsType[];
}
export type orderProductsPayloadType={
    comp_code:string;
    dist_code:string;
    mon:string;
    seq_id:string;
    year:string;
}

export type saveOrderType={
    document?:orderProductsType[];
    comp_code:string;
    user_id:string;
    dist_code:string;
    userType:string;
    status?:number;
    year:string;
    mon:string;
    seq_id:string;
    payment?:proposedOrderPaymentsType[]
}
export type saveSpecialOrderType={
    document?:specialProductsType[];
    status?:number;
    master:{
        DOCNO:string|null;
        TRN_DATE:string|null;
        DIST:string|undefined;
        COMP_CODE?:string|undefined;
        REMARKS?:number|undefined;
        COMP_DESC?:string|undefined;
        NAME:string|undefined;
        IS_DOWNLOAD?:string|undefined;
    }
    payment?:proposedOrderPaymentDetailsType[]
    comp_code?:string;
    seq_id?:string,
    REMARKS?: number,
    IS_DOWNLOAD?: string;
}
export type paymentListType={
    ACTIVE:string;
    IS_UPLOAD:string;
    PAY_DESC:string;
    PAY_ID:string;
}
export type fetchAllPaymentListApiResponse={
    data:paymentListType[];
}


export type proposedOrderPaymentsType = {
    PAY_ID: string;
    PAY_NO: null | string;
    PAY_AMT: string;
    COMP_CODE: string;
    DIST: string;
    YEAR: string;
    MON: string;
    SEQ_ID: string;
    ID?:string;
    BANK_NAME: null | string;
    IMAGE_NAME:string|null;
};

export type proposedOrderPaymentsApiResponse = {
    data: proposedOrderPaymentsType[];
    statusCode: number;
    statusDescription: string;
};


export type proposedOrderPaymentDetailsType = {
    DOC_NO: string;
    DIST: string | null;
    PAYMENT_MODE: string;
    AMOUNT: string;
    BANK_NAME: string | null;
    DEPOSIT_SLIP: string;
    DOC_TYPE: string;
    BANK_ID: string;
    IMAGE_NAME:string|null;
    ID: string;
    // COMP_CODE: string;
};

export type fetchAllProposedOrderPaymentDetailsApiResponse = {
    data: proposedOrderPaymentDetailsType[];
    statusCode: number;
    statusDescription: string;
};

export type bankType={
    data:{
        ID:string;
        BANK_SHORT_NAME:string|null;
        BANK_NAME:string;
    }[]
}