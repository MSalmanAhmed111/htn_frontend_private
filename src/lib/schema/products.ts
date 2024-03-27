

export type fetchAllProductsApiResponse= {
    data: productType[];
    statusCode: number;
    statusDescription: string;
}

export type productType={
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
    PRDSHORTNAME: string;
    PROD_CLS_CODE: number;
    COMMENTS: string | null;
    UNIT: null;
    MRP: string;
    SUB_PROD_CLS_CODE: number;
    SPRDPACK: string;
    SPRDIL: string;
    SPRDHV: string;
    SPRDCODE: string;
    RPRDHV: null;
    RPRDCODE: null;
    NON_PROMO: null;
    NL2005: null;
    RPRDPACK: null;
    RPRDIL: null;
    COMP_CODE: string;
    IS_UPLOAD: string;
    CLAIM_COMP_CODE: string;
    SALESTAXPER: string;
    ADDSURC: string;
    ADV_TAX: string;
    ADVTAX_F: string;
    ADVTAX_NF: string;
}