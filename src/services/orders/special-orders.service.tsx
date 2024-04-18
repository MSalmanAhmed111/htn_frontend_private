import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {z} from "zod";
import {fetchAlLSpecialOrdersApiResponse, specialOrderSearchSchema} from "@/lib/schema/special-order.ts";
import {
    fetchAllProposedOrdersApiResponse,
    fetchSpecialOrderProductsApiResponse,
    saveSpecialOrderType
} from "@/lib/schema/proposed-order.ts";
const SpecialOrdersService = () => {
    const useHandleSearchSpecialOrder = () => {
        function handleLogin(data:z.infer<typeof specialOrderSearchSchema>): Promise<fetchAlLSpecialOrdersApiResponse> {
            return axios.post("/api/special-orders/view", data).then((res) => res.data);
        }
        const onSuccess = async () => {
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
    const useFetchSpecialOrderProducts = (doc_no:string) => {
        function fetchProfile(): Promise<fetchSpecialOrderProductsApiResponse> {
            return axios.get(`/api/special-orders/get-list?doc_no=${doc_no}`).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`special-order-products`,doc_no],
            retry: 0,
        });
    };
    const useHandleSaveSpecialOrder = () => {
        const queryClient=useQueryClient();
        function handleSave(data:saveSpecialOrderType): Promise<fetchAllProposedOrdersApiResponse> {
            return axios.post("/api/special-orders/save", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Order Saved Successfully");
            await queryClient.invalidateQueries({queryKey:["special-order-products"]})
            await queryClient.invalidateQueries({queryKey:["proposed-order-payments-details"]})
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleSave,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useHandleSearchSpecialOrder,
        useFetchSpecialOrderProducts,
        useHandleSaveSpecialOrder
    };
};
export default SpecialOrdersService;
