
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance.ts";
import TokenService from "@/services/token.service.ts";
import {
    claimDetailsApiResponse,
    claimSearchApiResponse,
    claimTypesType,
    saveClaimType
} from "@/lib/schema/claims.ts";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";

const ClaimsService = () => {
    const useFetchClaimsSearch = (order_status:string,order_type:string,date_from:string|undefined,date_to:string|undefined) => {
        function fetchLogs(): Promise<claimSearchApiResponse> {
            return axios.get(`/api/claim-order/search?comp_code=${TokenService.getCompany()?.COMP_CODE}&order_type=${order_type}&order_status=${order_status}&date_to=${date_to}&date_from=${date_from}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            queryKey: [`claims`,order_status,order_type,date_from,date_to],
            retry: 0,
        });
    };
    const useFetchClaimDetails = (trn:string) => {
        function fetchLogs(): Promise<claimDetailsApiResponse> {
            return axios.get(`/api/claim-order/details/?trn_no=${trn}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            enabled:!!trn,
            queryKey: [`claims-detail`,trn],
            retry: 0,
        });
    };
    const useHandleSaveClaim = () => {
        const queryClient=useQueryClient();
        function handleSaveCategory(data:saveClaimType): Promise<saveClaimType> {
            return axios.post("/claim-order/save", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Category Saved Successfully");
            await queryClient.invalidateQueries({queryKey:["claims"]})
            await queryClient.invalidateQueries({queryKey:["claims-detail"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleSaveCategory,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    const useFetchClaimTypes = () => {
        function fetchLogs(): Promise<claimTypesType> {
            return axios.get(`/api/claim-order/claim-types`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchLogs,
            queryKey: [`claims-types`],
            retry: 0,
        });
    };
    return {
     useFetchClaimsSearch,
        useFetchClaimDetails,
        useHandleSaveClaim,
        useFetchClaimTypes
    };
};
export default ClaimsService;
