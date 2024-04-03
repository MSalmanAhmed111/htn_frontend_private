import {z} from "zod";


export const loginFormSchema = z.object({
    email:z.string(),
    pwd: z.string({required_error:"Password Is Required"}).min(2, {
        message: "Password must be at least 2 characters.",
    }),
})
export const userSchema=z.object({
    id:z.number(),
    name:z.string(),
    email:z.string(),
    username:z.string(),
    created_at:z.string(),
    updated_at:z.string(),
    deletedAt:z.string(),
    role:z.string().optional()
})

export const authSchema=z.object({
    statusDescription:z.string(),
    statusCode:z.number(),
    data:z.object({
        code:z.string().optional(),
        userType:z.string(),
        userID:z.string(),
    }),
    token:z.string()
})




export type loginApiResponse={
    statusDescription:string;
    statusCode:number;
    data:{
        code:string;
        userType:string;
        userID:string;
        IS_PROFILE_VERIFIED:boolean;
        IS_DRUG_LICENSE_VERIFIED:boolean;
        IS_PROFILE_COMPLETED:boolean;
        IS_DRUG_LICENSE_COMPLETED:boolean;
        IS_BANK_DETAILS_ADDED:boolean;
        IS_SALES_STRUC_ADDED:boolean;
        IS_DRUG_LICENSE_EXPIRED:boolean;
        IS_VEHICLES_ADDED:boolean;
        IS_STAFF_INFO_ADDED:boolean;
        IS_STRN_DETAILS_ADDED:boolean;
        IS_BUSINESS_TURNOVER_DETAILS_ADDED:boolean;
    }
    token:string;
}