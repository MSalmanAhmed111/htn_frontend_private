import {useLocation, useNavigate} from "react-router-dom";
import { usePDF } from 'react-to-pdf';

import {
    orderProductsType,
    proposedOrderPaymentsType,
    proposedOrderType
} from "@/lib/schema/proposed-order.ts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {useEffect, useMemo, useState} from "react";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import moment from "moment";
import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    ProposedOrderDetailsDataTable
} from "@/components/modules/order/proposed-orders/details/proposed-order-details-data-table.tsx";
import {
    PROPOSED_ORDER_DETAILS_COLS
} from "@/components/modules/order/proposed-orders/details/proposed-order-details-columns.tsx";
import TokenService from "@/services/token.service.ts";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Label} from "@/components/ui/label.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {ORDER_TYPE, USER_ROLES} from "@/lib/enums";
import {useUserStore} from "@/store/user.store.ts";
import {
    ProposedOrderPaymentsDataTable
} from "@/components/modules/order/proposed-orders/payments/proposed-order-payment-data-table.tsx";
import OrderService from "@/services/orders/order.service.tsx";
import useProposedOrderPaymentColumns
    from "@/components/modules/order/proposed-orders/payments/proposed-order-payment-cols.tsx";
import {exportToExcel} from "@/lib/helpers/export-to-xls.ts";

function calculateTotalValues(data: orderProductsType[]) {
    let totalOrdQty = 0;
    let totalDsitOrdrValue = 0;
    let totalDistOrdrQty = 0;
    let totalValue = 0;

    data.forEach((item) => {
        totalOrdQty += parseInt(item.ORD_QTY, 10);
        totalDsitOrdrValue += parseInt(item.DSIT_ORDR_VALUE, 10);
        totalDistOrdrQty += parseInt(item.DIST_ORDR_QTY, 10);
        totalValue += parseInt(item.VALUE, 10);
    });

    return {
        totalOrdQty,
        totalDsitOrdrValue,
        totalDistOrdrQty,
        totalValue
    };
}


const ProposedOrderDetailsPage=()=>{
    const { targetRef } = usePDF({filename: 'page.pdf'});

    const {useHandleSaveProposedOrder}=ProposedOrderService()
    const {mutate:saveOrder,isPending:isSaveOrderPending}=useHandleSaveProposedOrder();
    const location = useLocation();
    const navigate=useNavigate();
    const {userRole}=useUserStore();
    const data:proposedOrderType = location.state;
    console.log(data,"daa")
    useEffect(()=>{
        if(!data){
            navigate(-1);
        }
    },[data])
    const payload={
        comp_code:data.COMP_CODE,
        dist_code:data.DIST,
        mon:data.MON,
        seq_id:data.SEQ_ID,
        year:data.YEAR,
    }
    const {useFetchOrderProducts,useFetchProposedOrderPayments}=ProposedOrderService();
    const {data:paymentDetails}=useFetchProposedOrderPayments({
        comp_code:data.COMP_CODE,
        dist_code:data.DIST,
        year:data.YEAR,
        mon:data.MON,
        seq_id:data.SEQ_ID,
    });
    const {data:orderData,isLoading:isOrderDataLoading}=useFetchOrderProducts(payload);
    const [orderState,setOrderState]=useState<orderProductsType[]>([]);
    const [paymentState,setPaymentState]=useState<proposedOrderPaymentsType[]>()
    useEffect(() => {
        if(orderData){
            setOrderState(orderData?.data)
        }
    }, [orderData]);
    useEffect(() => {
        if(paymentDetails){
            setPaymentState(paymentDetails.data)
        }
    }, [paymentDetails]);
    const totals = useMemo(() => calculateTotalValues(orderState), [orderState]);
    const {useHandleCancelOrder}=OrderService();
    const {mutate:handleCancelOrder,isPending:isHandleCancelOrderPending}=useHandleCancelOrder()
    const PROPOSED_ORDER_PAYMENT_COLS=useProposedOrderPaymentColumns(paymentState,setPaymentState);
    const master=useMemo(()=>{
        if(!isOrderDataLoading&&orderData){
            return orderData.master;
        }

    },[orderData,isOrderDataLoading])

    if(isOrderDataLoading){
        return <LoadingPage/>
    }
    const date2 = moment(master?.CONFIRM_DATE);
    const date1 = moment(master?.TRN_DATE.replace("0023","2023"))

    const diffInDays = date2.diff(date1, 'days');

    const paymentDate=moment(master?.PAYMENT_CONFIRM_DATE);
    const paymentDiff = date2.diff(paymentDate, 'days');


    return(
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="w-full m-auto gap-8">
                    <div className="col-span-5 xl:col-span-3">
                        <div
                            className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="flex justify-between items-center border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Proposed Orders
                                </h3>

                            </div>
                            {diffInDays > 0 && <Alert variant={"destructive"} className={"w-4/5 m-auto p-4 mt-4"}>
                                <AlertTitle>Heads up!</AlertTitle>
                                <AlertDescription>
                                    Sale Order Due Date Vs Confirmation Date {diffInDays} Days
                                </AlertDescription>
                            </Alert>}
                            {paymentDiff > 0 && <Alert variant={"destructive"} className={"w-4/5 m-auto p-4 mt-4"}>
                                <AlertTitle>Heads up!</AlertTitle>
                                <AlertDescription>
                                    Confirmation Date Vs Payment Date {paymentDiff} Days
                                </AlertDescription>
                            </Alert>}
                            <div  className="p-7 mb-2">
                                <div>
                                    <div
                                        className={"w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4"}>
                                        <div className={"mt-2"}>
                                            <Label>Company Name</Label>
                                            <Input disabled={true}
                                                   defaultValue={TokenService.getCompany()?.COMP_DESC}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Distributor Name</Label>
                                            <Input disabled={true}
                                                   defaultValue={TokenService.getUser()?.data.userID}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Month</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.MON}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Order #</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.DOCNO?.toString()||"None"}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Order Date</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.TRN_DATE?.split("T")[0]}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Confirm Date</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.CONFIRM_DATE?.split("T")[0] ?? ""}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>

                                    </div>
                                    <Tabs

                                        defaultValue={master?.IS_DOWNLOAD && master?.IS_DOWNLOAD === "Y" ? "payments" : "products"}
                                        className="w-full mt-6">
                                        <TabsList>
                                            <TabsTrigger value="products">Products</TabsTrigger>
                                            <TabsTrigger disabled={!master?.IS_DOWNLOAD || master?.IS_DOWNLOAD === "N"}
                                                         value="payments">Payments</TabsTrigger>
                                        </TabsList>
                                        <TabsContent  ref={targetRef} value="products">
                                            <Button className={"bg-primary text-white"} onClick={() => exportToExcel(orderState,`${data.DOCNO}`)}>Export as Excel</Button>
                                            {!isOrderDataLoading &&
                                                <ProposedOrderDetailsDataTable columns={PROPOSED_ORDER_DETAILS_COLS}
                                                                               data={orderState || []}
                                                                               setData={setOrderState}/>}
                                        </TabsContent>
                                        <TabsContent value="payments">
                                            {!isOrderDataLoading && paymentState &&master&&
                                                <ProposedOrderPaymentsDataTable netAmount={totals.totalValue}
                                                                                master={master}
                                                                                columns={PROPOSED_ORDER_PAYMENT_COLS}
                                                                                data={paymentState || []}
                                                                                setData={setPaymentState}/>}
                                        </TabsContent>
                                    </Tabs>
                                    <div className={"text-zinc-900 mt-6 mb-6"}>
                                        <h2 className={"text-2xl font-bold"}>Order Details</h2>
                                        <div
                                            className={"w-full mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4"}>
                                            <div className={"mt-2"}>
                                                <Label>Total Actual Quantity</Label>
                                                <Input disabled={true} value={totals.totalOrdQty.toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                            <div className={"mt-2"}>
                                                <Label>Total Actual Amount</Label>
                                                <Input disabled={true} value={totals.totalValue.toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                            <div className={"mt-2"}>
                                                <Label>Total Proposed Quantity</Label>
                                                <Input disabled={true} value={totals.totalDistOrdrQty.toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                            <div className={"mt-2"}>
                                                <Label>Total Proposed Amount</Label>
                                                <Input disabled={true}
                                                       value={totals.totalDsitOrdrValue.toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                            <div className={"mt-2"}>
                                                <Label>Difference Quantity</Label>
                                                <Input disabled={true}
                                                       value={Math.abs(totals.totalOrdQty - totals.totalDistOrdrQty).toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                            <div className={"mt-2"}>
                                                <Label>Difference Amount</Label>
                                                <Input disabled={true}
                                                       value={Math.abs(totals.totalValue - totals.totalDsitOrdrValue).toLocaleString()}
                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                            </div>
                                        </div>
                                    </div>

                                    {userRole === USER_ROLES.DISTRIBUTOR && master?.IS_DOWNLOAD === "N" &&
                                        <div className={"flex items-center gap-x-4"}>
                                            <Button onClick={() => {
                                                saveOrder({
                                                    ...payload,
                                                    document: orderState,
                                                    userType: TokenService.getUser()?.data.userType || "",
                                                    status: -1,
                                                    user_id: TokenService.getUser()?.data.userID || ""
                                                })
                                            }} type={"button"} className={"text-white"}>{isSaveOrderPending ?
                                                <DefaultLoader/> : "Save Changes"}</Button>
                                            <Dialog>
                                                <DialogTrigger>
                                                    <Button type={"button"}
                                                            className={"bg-zinc-900 dark:bg-primary text-white"}>Confirm
                                                        Order</Button>
                                                </DialogTrigger>
                                                <DialogContent>
                                                    <DialogHeader>
                                                        <DialogTitle>Confirm Order</DialogTitle>
                                                        <DialogDescription>
                                                            This action cannot be undone. This will mark your order as
                                                            completed and cant be modified
                                                        </DialogDescription>
                                                    </DialogHeader>
                                                    <DialogFooter>
                                                        <Button type={"button"}>No</Button>
                                                        <Button type={"button"} onClick={() => {
                                                            saveOrder({
                                                                ...payload,
                                                                userType: TokenService.getUser()?.data.userType || "",
                                                                status: 1,
                                                                user_id: TokenService.getUser()?.data.userID || ""
                                                            })
                                                        }}>{!isSaveOrderPending ? "Yes" : <DefaultLoader/>}</Button>
                                                    </DialogFooter>
                                                </DialogContent>
                                            </Dialog>
                                        </div>}
                                </div>
                            </div>
                            <div className={"flex justify-center items-center"}>
                                {userRole === USER_ROLES.ADMIN &&master?.IS_DOWNLOAD === "N"&&
                                    <Button disabled={isHandleCancelOrderPending} onClick={() => {
                                        handleCancelOrder({
                                            doc_no: master.DOCNO || "",
                                            doc_type: ORDER_TYPE.PORDER
                                        })
                                    }} className={"text-white m-4"}>
                                        {isHandleCancelOrderPending ? <DefaultLoader/> : "Cancel Order"}
                                    </Button>}
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
export default ProposedOrderDetailsPage;