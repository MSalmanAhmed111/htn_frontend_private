import {z} from "zod";

export const generalProfileFormSchema = z.object({
    name_id_dist:z.string({
        required_error: "Distributor Name Is Required",
    }),
    area:z.string({
        required_error: "Area Is Required",
    }),
    address:z.string({
        required_error: "Address Is Required",
    }),
    propriter:z.string({
        required_error: "Propriter Name Is Required",
    }),
    telephone:z.string({
        required_error: "Office Telephone Is Required",
    }),
    fax:z.string({
        required_error: "Fax Number Is Required",
    }),
    mobile:z.string({
        required_error: "Mobile Number Is Required",
    }),
    tel_res:z.string({
        required_error: "Telephone Number Is Required",
    }),
    office_email:z.string({
        required_error: "Email Is Required",
    }).email({message:"Must Be A Valid Email"}),
    work_holiday:z.string({
        required_error: "Weekly Holiday Is Required",
    }),
    userID:z.string().optional(),
    id:z.string().optional(),
    comp_code:z.string().optional()
})


export type profileDataApiResponse = {
    data: {
        COMP_CODE: string;
        DIST: string;
        DIST_NAME: string;
        AREA: string | null;
        ADDRESS: string | null;
        NAME_OF_PROPRITER: string | null;
        TEL_OFFICE: string | null;
        MOBILE: string | null;
        OFF_EMAIL: string | null;
        TEL_RES: string | null;
        FAX_NO: string | null;
        WEEKLY_HOLIDAY: string | null;
        PROFILE_ID: string;
        PROFILE_VERIFIED: string | null;
    }[];
    statusCode: number;
    statusDescription: string;
};

export const bankDetailsSchema=z.object({
   data:z.array(z.object({
       bank_name:z.string(),
       branch_name:z.string(),
       city:z.string(),
       account_number:z.string(),
   })),
    userID:z.string(),
    comp_code:z.string()
})

export type fetchBankProfileApiResponse= {
    data: fetchBankProfile[];
    statusCode: number;
    statusDescription: string;
}

export type fetchBankProfile= {
    COMP_CODE: string;
    DIST: string;
    BANK_NAME: string;
    BRANCH_NAME: string;
    ID: string;
    BANK_ID: string;
    ACCOUNT_NUMBER: string;
}

export const identitySchema=z.object({
    data:z.array(z.object({
        active_from:z.string(),
        dist:z.string(),
        numbers:z.string(),
        particulars:z.string(),
        strn_id:z.string(),
    })),
    userID:z.string(),
    comp_code:z.string()
})


export type fetchAllIdentitesApiResponse= {
    data: identityData[];
    statusCode: number;
    statusDescription: string;
}

export type identityData= {
    id: string;
    particulars: string;
    numbers: string ;
    active_from: string;
    strn_id: string;
    valid_till: string | null;
}


export type fetchAllBusinessTurnoverApiResponse= {
    data: businessTurnover[];
    statusCode: number;
    statusDescription: string;
}

export type  businessTurnover= {
    id: string;
    sales_2019: number | null;
    sales_2020: number | null;
    sales_2021: number | null;
    sales_2022: number | null;
    sales_2023: number | null;
    startup_date: Date;
}

export const businessTurnoverSchema=z.object({
    data:z.array(z.object({
        company_name:z.string(),
        particulars:z.string(),
        numbers:z.string(),
        startup_date:z.string(),
        sales:z.array(z.object({
            year:z.string(),
            sale:z.string(),
        })),
    })),
    userID:z.string(),
    comp_code:z.string()
})


export type fetchAllStaffApiResponse= {
    data: staffType[];
    statusCode: number;
    statusDescription: string;
}

export type staffType= {
    id: string;
    designation: string;
    contact_no: string;
    nature_of_job: string;
}


export const staffDetailsSchema=z.object({
    data:z.array(z.object({
        contact_no:z.string(),
        designation:z.string(),
        name_of_dist_team:z.string(),
        nature_of_job:z.string(),
    })),
    userID:z.string(),
    comp_code:z.string()
})