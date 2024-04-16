import {z} from "zod";

export type categoryType={
    CATEGORY_ID: string;
    TYPE:string;
    SUBCATEGORIES:string[];
    CATEGORY: string;
}

export type fetchAllCategoriesApiResponse = {
    data: categoryType[];
    statusCode: number;
    statusDescription: string;
};

export const categorySchema=z.object({
    CAT:z.string({required_error:"Category Name Is Required"}),
    SUBCATEGORIES:z.array(z.string()),
    TYPE:z.any({required_error:"Category Type Is Required"})
})