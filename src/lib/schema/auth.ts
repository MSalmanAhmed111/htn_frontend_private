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


