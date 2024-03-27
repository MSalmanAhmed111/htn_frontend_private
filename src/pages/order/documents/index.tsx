
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DocumentService from "@/services/document.service.tsx";
import {DocumentsDataTable} from "@/components/modules/order/download-documents/documents-data-table.tsx";
import {DOCUMENT_COLS} from "@/components/modules/order/download-documents/documents-columns.tsx";
import tokenService from "@/services/token.service.ts";
import {useState} from "react";

const DocumentsPage=()=>{
    const {useFetchAllDocuments}=DocumentService()
    const company=tokenService.getCompany();
    const user=tokenService.getUser();
    console.log(user)
    const [docType]=useState("INVOICE");
    const payload={
        COMP_CODE:company?.COMP_CODE,
        DISTCODE:user?.data.code,
        DOC_TYPE:docType
    }
    const {data:documentData,isLoading:isDocumentDataLoading}=useFetchAllDocuments(payload)
    return(
        <DashboardLayout>
            {isDocumentDataLoading?<LoadingPage/>:<>
                {documentData&&<DocumentsDataTable columns={DOCUMENT_COLS} data={documentData?.data}/>}
            </>}
        </DashboardLayout>
    )
}
export default DocumentsPage;
