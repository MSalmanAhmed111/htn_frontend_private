import {z} from "zod";

export type categoryType={
    CATEGORY_ID: string;
    CATEGORY: string;
}

export type fetchAllCategoriesApiResponse = {
    data: categoryType[];
    statusCode: number;
    statusDescription: string;
};

export const categorySchema=z.object({
    CAT:z.string(),
    CAT_ID:z.string()
})