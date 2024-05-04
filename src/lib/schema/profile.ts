import {z} from "zod";

export const generalProfileFormSchema = z.object({
    name_id_dist:z.string({
        required_error: "Distributor Name Is Required",
    }).min(2,"Distributor Name Must Be Atleast 2 Characters"),
    area:z.string({
        required_error: "Area Is Required",
    }).min(4,"Area Must Be Atleast 4 Characters"),
    address:z.string({
        required_error: "Address Is Required",
    }).min(5,"Address Must Be Atleast 5 Characters"),
    proprietors:z.array(z.object({
        NAME:z.string({required_error:"Proprietor Name Is Required"}).min(2,"Name Should Be Atleast 4 Characters"),
        CNIC: z.string({ required_error: "Proprietor CNIC Is Required" }).refine(value => !/_/.test(value), { message: "Invalid CNIC" }),
        MOBILE:z.string({required_error:"Proprietor Mobile Is Required"}).min(11,"Mobile No Must Be Atleast 11 Characters"),
    }),{required_error:"Proprietors Are Required"}),
    telephone:z.string({
        required_error: "Office Telephone Is Required",
    }).min(6,"Telephone Must Be Atleast 6 Digits"),
    fax:z.string({
        required_error: "Fax Number Is Required",
    }).min(8,"Fax No Must Be Atleast 8 Digits"),
    office_email:z.string({
        required_error: "Email Is Required",
    }).email({message:"Must Be A Valid Email"}),
    work_holiday:z.string({
        required_error: "Weekly Holiday Is Required",
    }),
    userID:z.string().optional(),
    id:z.string().optional(),
    comp_code:z.string().optional(),
    ntn:z.string({required_error:"NTN Number Is Required"}).min(7,"NTN Must Be Minimum 6 Characters"),
    ntn_active_from:z.string({required_error:"NTN Active Date Is Required"}).min(1,"NTN Active Date Is Required"),
    ntn_valid_till:z.string({required_error:"NTN End Date Is Required"}).min(1,"NTN End Date Is Required"),
    strn:z.string({required_error:"STRN Number Is Required"}).min(13,"STRN Must Be Atleast 13 Characters"),
    strn_active_from:z.string({required_error:"STRN Active Date Is Required"}).min(1,"STRN Active Date Is Required"),
    strn_valid_till:z.string({required_error:"STRN End Date Is Required"})
})

type Proprietor = {
    CNIC: string;
    NAME: string;
    MOBILE: string;
};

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
        PROPRIETORS: Proprietor[];
        NTN: string;
        NTN_ACTIVE_FROM: string;
        NTN_VALID_TILL: string;
        STRN: string;
        STRN_ACTIVE_FROM: string;
        STRN_VALID_TILL: string;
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

export type bankStateType={
    bank_name:string;
    branch_name:string;
    city:string;
    account_number:string;
}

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
    CITY:string;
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
    // id: string;
    sales:{
        sale:number;
        year:number;
    }[];
    // particulars:string;
    company_name:string;
    startup_date: string;
}

export const businessTurnoverSchema=z.object({
    data:z.array(z.object({
        company_name:z.string().min(1,"Company Name Is Required"),
        startup_date:z.string().min(1,"Startup Date Is Required"),
        sales:z.array(z.object({
            year:z.number(),
            sale:z.number(),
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
    name_of_dist_team:string;
}


export const staffDetailsSchema=z.object({
    data:z.array(z.object({
        contact_no:z.string().optional(),
        designation:z.string().optional(),
        name_of_dist_team:z.string().optional(),
    })),
    userID:z.string(),
    comp_code:z.string()
})


export const drugLicenseFormSchema=z.object({
    userID:z.string(),
    comp_code:z.string(),
    data:z.object({
        FORM_NO:z.string().min(1,"Form No Is Required"),
        NATURE_OF_LICENSE:z.string().min(1,"Nature Of License Is Required"),
        FROMS:z.string().min(1,"License Starting Date Is Required"),
        TOS:z.string().min(1,"License Ending Date Is Required"),
        DRUG_LICENSE_NO:z.string(),
        PROPRIETORS:z.array(z.object({
            PROPRIETOR_NAME:z.string().min(2,"Name Must Be Atleast 2 Characters"),
            PROPRIETORS_FATHER_NAME:z.string().min(2,"Father Name Must Be Atleast 2 Characters"),
            CNIC: z.string({ required_error: "Proprietor CNIC Is Required" }).refine(value => !/_/.test(value), { message: "Invalid CNIC" }),
        })),
        DIST_ADDRESS:z.string().min(5,"Must Be Atleast 5 Characters")
    })
})

export type licenseType={
    ID: string;
    FORM_NO: string | null;
    NATURE_OF_LICENSE: string | null;
    DRUG_LICENSE_NO: string | null;
    FROMS: string | null; // Consider changing this to a Date type if the value is expected to be a valid date string
    TOS: string | null; // Consider changing this to a Date type if the value is expected to be a valid date string
    CONFIRMATION_DATE: string | null; // Consider changing this to a Date type if the value is expected to be a valid date string
    PROPRIETOR_NAME: string | null;
    DIST_DRUG_LICENSE_ID:string;
    PROPRIETORS_FATHER_NAME: string | null;
    CNIC: string | null;
    DIST_ADDRESS: string | null;
    PROPRIETORS:any;
    IMAGE:string;
    STATUS:string|null;
}

export type fetchAllLicenseApiRes = {
    data: licenseType[];
    statusCode: number;
    statusDescription: string;
};

export type approveDrugLicenseType={
    user_type:string;
    id:string;
    status:string;
}


export const structuringFormSchema=z.object({
    userID:z.string(),
    comp_code:z.string(),
    no_of_bricks:z.number(),
    no_of_pharmacies:z.number(),
    distributor_coverage:z.string().min(1,"Distribution Coverage Is Required"),
    order_brookers:z.number(),
    no_delivery_man:z.number(),
    merge_ord_broker:z.number(),
    vehicles:z.object({
        three_wheelers:z.number(),
        vans:z.number(),
        bikes:z.number()
    })
})

export type structuringType={
    data:{
        sales_structure:{
            userID:string;
            comp_code:string;
            no_of_bricks:string;
            no_of_pharnacies:string;
            distributor_coverage:string;
            order_brookers:string;
            no_delivery_man:string;
            merge_ord_broker:string;
        };
        vehicles:{
            THREE_WHEELERS:string;
            VANS:string;
            BIKES:string;
        }
    }[]
}