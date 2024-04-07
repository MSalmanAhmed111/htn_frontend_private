import {z} from "zod";

export type distributorType=z.infer<typeof distributorSchema>


export const distributorSchema=z.object({
    CODE:z.string(),
    NAME:z.string(),
    DIST_TYPE:z.string(),
    ADVANCE_TAX:z.string(),
    USER_ID:z.string(),
    FILER:z.string()
})



export type fetchAllDistributorApiResponse = {
    data: distributorType[];
    statusCode: number;
    statusDescription: string;
};