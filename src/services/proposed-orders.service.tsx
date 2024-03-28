import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery} from "@tanstack/react-query";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {
    fetchAllProposedOrdersApiResponse, fetchOrderProductsApiResponse,
    orderProductsPayloadType,
    orderSearchSchema
} from "@/lib/schema/proposed-order.ts";
import {z} from "zod";
const ProposedOrderService = () => {

    const useHandleSearchOrders = () => {

        function handleLogin(data:z.infer<typeof orderSearchSchema>): Promise<fetchAllProposedOrdersApiResponse> {
            return axios.post("/api/orders/Search", data).then((res) => res.data);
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
    const useFetchOrderProducts = (data:orderProductsPayloadType) => {
        function fetchProfile(): Promise<fetchOrderProductsApiResponse> {
            return axios.post("/api/orders/pOrder/proposed_orderJSON", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`order-products`,data.mon,data.comp_code,data.dist_code,data.year,data.seq_id],
            retry: 0,
        });
    };
    return {
        useHandleSearchOrders,
        useFetchOrderProducts
    };
};
export default ProposedOrderService;
