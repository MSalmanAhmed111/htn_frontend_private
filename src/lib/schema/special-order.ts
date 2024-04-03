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