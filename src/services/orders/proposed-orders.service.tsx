import axios from "@/lib/config/axios-instance.ts";
import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {toast} from "sonner";
import {errorType} from "@/lib/types";
import {viewError} from "@/lib/helpers";
import {
    bankType,
    fetchAllPaymentListApiResponse, fetchAllProposedOrderPaymentDetailsApiResponse,
    fetchAllProposedOrdersApiResponse, fetchOrderProductsApiResponse,
    orderProductsPayloadType,
    orderSearchSchema, proposedOrderPaymentsApiResponse, saveOrderType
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

    const useHandleSaveProposedOrder = () => {
        const queryClient=useQueryClient();
        function handleSave(data:saveOrderType): Promise<fetchAllProposedOrdersApiResponse> {
            return axios.post("/api/orders/pOrder/save_proposed_order", data).then((res) => res.data);
        }
        const onSuccess = async () => {
            toast.success("Order Saved Successfully");
            await queryClient.invalidateQueries({queryKey:["order-products"]})
            await queryClient.invalidateQueries({queryKey:["order-payments"]})
            await queryClient.invalidateQueries({queryKey:["proposed-order-payments"]})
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

    const useFetchOrderPayments = () => {
        function fetchProfile(): Promise<fetchAllPaymentListApiResponse> {
            return axios.get("/api/orders/pOrder/get-payment-list").then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`order-payments`],
            retry: 0,
        });
    };
    const useFetchGetBankDetails = () => {
        function fetchProfile(): Promise<bankType> {
            return axios.get("/api/orders/pOrder/get_bank").then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`bank-details`],
            retry: 0,
        });
    };
    const useFetchProposedOrderPayments = (data:orderProductsPayloadType) => {
        function fetchProfile(): Promise<proposedOrderPaymentsApiResponse> {
            return axios.post("/api/orders/pOrder/proposed_orderPaymentJSON", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`proposed-order-payments`,data.mon,data.comp_code,data.dist_code,data.year,data.seq_id],
            retry: 0,
        });
    };
    const useFetchProposedOrderPaymentDetails = (data:any) => {
        function fetchProfile(): Promise<fetchAllProposedOrderPaymentDetailsApiResponse> {
            return axios.post("/api/orders/pOrder/get_payment_detail", data).then((res) => res.data);
        }

        return useQuery({
            queryFn: fetchProfile,
            queryKey: [`proposed-order-payments-details`,data.DOC_NO],
            retry: 0,
        });
    };
    const useFetchProposedOrderPaymentImage = () => {
        function fetchProfile(data:{ROWID:string}): Promise<fetchAllProposedOrderPaymentDetailsApiResponse> {
            return axios.post("/api/orders/pOrder/GetImagePayment", data).then((res) => res.data);
        }

        return useMutation({
            mutationFn: fetchProfile,
            retry: 0,
        });
    };
    // const useHandleInsertPayment = () => {
    //     function handleSave(data:z.infer<typeof paymentFormSchema>): Promise<fetchAllProposedOrdersApiResponse> {
    //         return axios.post("/api/orders/pOrder/payment-insert", {PAYMENT:data}).then((res) => res.data);
    //     }
    //     const onSuccess = async () => {
    //         toast.success("Payment Added Successfully");
    //     };
    //     const onError = (error: errorType) => {
    //         toast.error(viewError(error.response.data.statusDescription));
    //     };
    //
    //     return useMutation({
    //         mutationFn: handleSave,
    //         onError,
    //         onSuccess,
    //         retry: 0,
    //     });
    // };
    return {
        useHandleSearchOrders,
        useFetchProposedOrderPaymentDetails,
        useFetchOrderProducts,
        useHandleSaveProposedOrder,
        useFetchOrderPayments,
        useFetchGetBankDetails,
        useFetchProposedOrderPayments,
        useFetchProposedOrderPaymentImage,
        // useHandleInsertPayment,
    };
};
export default ProposedOrderService;
