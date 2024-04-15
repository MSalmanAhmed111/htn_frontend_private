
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

export type fetchAllReplenishmentsApiResponse={
    data:replenishmentType[]
}