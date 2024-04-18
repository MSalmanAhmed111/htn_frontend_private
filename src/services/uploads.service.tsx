


import {useMutation, useQueryClient} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance.ts";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
const UploadsService = () => {
    const queryClient=useQueryClient();
    const useHandleUploadDoc = () => {

        function handleLogin(data:FormData): Promise<any> {
            return axios.post("/api/docs/upload", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Document Uploaded Successfully");
            await queryClient.invalidateQueries({queryKey:["document-media"]})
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
    const useHandleUploadGeneralDoc = () => {

        function handleLogin(data:FormData): Promise<any> {
            return axios.post("/api/docs/general/upload", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Documents Uploaded Successfully");
            await queryClient.invalidateQueries({queryKey:["general-doc"]})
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
        useHandleUploadDoc,
        useHandleUploadGeneralDoc
    };
};
export default UploadsService;
