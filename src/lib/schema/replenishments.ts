
export type replenishmentType={
    COMP_CODE:string;
    fst_ord_qty:string;
    fst_ord_val:string;
    sec_ord_qty:string;
    sec_ord_val:string;
    yr:string;
    mn:string;
    REP_DATE:string;
}

export type replenishmentProductDetailsType= {
    REP_DATE: string;
    COMP_CODE: string;
    DIST: string;
    DIST_NAME: string;
    ADDSURCVAL: string | null;
    ADVTAXVAL1: string;
    ADVTAXVAL2: string;
    CLOS_QTY: string;
    FST_ORD_QTY: string;
    FST_ORD_VAL: string;
    MSTRCARTON: string;
    OPENING: string;
    PACKSIZE: string;
    PNAME: string;
    PRODUCT: string;
    PUR: string;
    REP_QTY: string;
    REP_VALUE: string;
    SALESTAXVAL: string | null;
    SALESTAXVAL2: string | null;
    SEC_ORD_QTY: string;
    SEC_ORD_VAL: string;
    TOT_SALES_QTY: string;
}
export type fetchAllDistReplenishmentsApiResponse={
    data:replenishmentProductDetailsType[]
}
export type fetchAllReplenishmentsApiResponse={
    data:replenishmentType[]
}