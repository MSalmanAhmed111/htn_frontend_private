
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import axios from "@/lib/config/axios-instance.ts";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import TokenService from "@/services/token.service.ts";
import {fetchAllReplenishmentsApiResponse} from "@/lib/schema/replenishments.ts";
const ReplenishmentService = () => {
    const queryClient=useQueryClient();
    const useFetchReplenishments = (year:string,month:string) => {
        function fetchProfile(): Promise<fetchAllReplenishmentsApiResponse> {
            return axios.get(`/api/replinishment?comp_code=${TokenService.getCompany()?.COMP_CODE}&year=${year}&month=${month}`).then((res) => res.data);
        }
        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`replenishments`,year,month],
            retry: 0,
        });
    };

    const useFetchDistributorReplenishments = (year:string,month:string) => {
        function fetchProfile(): Promise<fetchAllReplenishmentsApiResponse> {
            return axios.get(`/api/replinishment/dist-details/?comp_code=${TokenService.getCompany()?.COMP_CODE}&year=${year}&month=${month}`).then((res) => res.data);
        }
        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`replenishments-dist`,year,month],
            retry: 0,
        });
    };
    const useHandleGenerateReplenishments= () => {

        function handleLogin(): Promise<any> {
            return axios.get("/api/replinishment/generate-porders").then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Replenishments Generated Successfully");
            await queryClient.invalidateQueries({queryKey:["replenishments"]})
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
        useFetchReplenishments,
        useHandleGenerateReplenishments,
        useFetchDistributorReplenishments
    };
};
export default ReplenishmentService;