
export type  documentType ={
    DOC_TYPE: string;
    FILE_NAME:string;
    SAPCODE: null | string;
    YEAR: string;
    MON: string;
    DOC_NUMBER: string;
    FILE_TYPE: string;
    FILE_URL: string;
    HASH: null | string;
    UPLOAD_DATE: string;
    UPLOAD_TIME: string;
    CLIENT_VIEW: 'YES' | 'NO';
    STOCK_RECEIVE: 'YES' | 'NO';
    STOCK_RECEIVE_DATE: null | string;
    CLIENT_VIEW_DATE: null | string;
    LEDGER_VIEW: null | string;
    LEDGER_VIEW_DATE: null | string;
    ID: string;
    TO:string;
    FROM:string;
    IS_CONFIRMED:boolean;
}

export type fetchAllDocumentsApiResponse= {
    data: documentType[];
    statusCode: number;
    statusDescription: string;
}
export type documentPayloadType={
    COMP_CODE:string|undefined,
    DISTCODE:string|undefined,
    DOC_TYPE:string|undefined
}