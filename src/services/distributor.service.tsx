
import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery} from "@tanstack/react-query";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {
    fetchAllProposedOrdersApiResponse,
    orderSearchSchema
} from "@/lib/schema/proposed-order.ts";
import {z} from "zod";
import {distributorType, fetchAllDistributorApiResponse} from "@/lib/schema/distributor.ts";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
const DistributorService = () => {
    const {userRole}=useUserStore();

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
    const useHandleUpdateDistributor = () => {
        function handleLogin(data:distributorType[]): Promise<fetchAllProposedOrdersApiResponse> {
            return axios.put("/api/distributor", {data:data}).then((res) => res.data);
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
    const useFetchAllDistributors = (data:{COMP_CODE:string|undefined}) => {
        function fetchProfile(): Promise<fetchAllDistributorApiResponse> {
            return axios.post("/api/distributor", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`order-products`],
            enabled:userRole===USER_ROLES.ADMIN,
            retry: 0,
        });
    };
    return {
        useHandleSearchOrders,
        useFetchAllDistributors,
        useHandleUpdateDistributor
    };
};
export default DistributorService;
