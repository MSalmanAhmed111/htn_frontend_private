import {z} from "zod";

export const complaintFormSchema=z.object({
    comment:z.string({required_error:"Comment Is Required"}),
    subject:z.string(),
    category_id:z.string().min(1,"Category Is Required"),
    image:z.any(),
    subcategory_name:z.string().optional(),
    comp_code:z.string(),
    category_type:z.string().min(1,"Category Type Is Required")
})

export type fetchAlLComplaintsApiResponse = {
    data: queryItemType[];
    statusCode: number;
    statusDescription: string;
};

export type queryItemType = {
    COMP_CODE: string;
    DIST: string;
    SUBJECT: string;
    CATEGORY_ID: string;
    COMMENTS: string;
    STATUS: string;
    CREATED_DATE: string;
    CREATED_BY: string | null;
    UPDTED_DATE: string | null;
    UPDATED_BY: string | null;
    ID: string;
    CLOSE_DATE: string | null;
    CLIENT_READ: string | null;
    ADMIN_READ: string | null;
    SUBCATEGORY_NAME: string | null;
    QRY_ID: string | null;
    IMAGE: string | null;
    SUBCATEGORIES:string[];
    TYPE:string;
    CATEGORY:string;
    IMAGE_ID: string | null;
};