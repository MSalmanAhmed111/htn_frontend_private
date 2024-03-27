import {z} from "zod";

export const companySchema=z.object({
    COMP_CODE:z.string(),
    COMP_SHT_DESC:z.string(),
    COMP_DESC:z.string(),
    IS_UPLOAD:z.string(),
    DISPLAY_ORDER:z.string()
})

export type fetchAllCompaniesApiResponse={
    data:z.infer<typeof companySchema>[]
}