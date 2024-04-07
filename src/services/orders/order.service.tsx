import {fetchAllProposedOrdersApiResponse} from "@/lib/schema/proposed-order.ts";
import axios from "@/lib/config/axios-instance.ts";
import {errorType} from "@/lib/types";
import {toast} from "sonner";
import {viewError} from "@/lib/helpers";
import {useMutation} from "@tanstack/react-query";

export type cancelPayloadType={
    doc_no:string;
    doc_type:string;
}


const OrderService = () => {
    const useHandleCancelOrder = () => {
        function handleCancelOrder(data:cancelPayloadType): Promise<fetchAllProposedOrdersApiResponse> {
            return axios.put("/api/orders/cancel/", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast("Order Canceled Successfully");
        };
        const onError = (error: errorType) => {
            toast.error(viewError(error.response.data.statusDescription));
        };

        return useMutation({
            mutationFn: handleCancelOrder,
            onError,
            onSuccess,
            retry: 0,
        });
    };
    return {
        useHandleCancelOrder
    };
};
export default OrderService;
