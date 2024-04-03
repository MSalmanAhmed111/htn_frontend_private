

import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance.ts";
import {documentPayloadType, fetchAllDocumentsApiResponse} from "@/lib/schema/documents.ts";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
const DocumentService = () => {
    const queryClient=useQueryClient();
    const useFetchAllDocuments = (data:documentPayloadType) => {
        function fetchProfile(): Promise<fetchAllDocumentsApiResponse> {
            return axios.post("/api/docs/get-all-dist-docs", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            enabled:!!data.DISTCODE&&!!data.COMP_CODE&&!!data.DOC_TYPE,
            queryKey: [`documents`,data.DOC_TYPE,data.DISTCODE,data.COMP_CODE],
            retry: 0,
        });
    };
    const useHandleSaveDocStatus = () => {

        function handleLogin(data:{id:string}): Promise<any> {
            return axios.post("/api/docs/save-doc-status", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Document Updated Successfully");
            await queryClient.invalidateQueries({queryKey:["documents"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleLogin,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useFetchAllDocuments,
        useHandleSaveDocStatus
    };
};
export default DocumentService;
