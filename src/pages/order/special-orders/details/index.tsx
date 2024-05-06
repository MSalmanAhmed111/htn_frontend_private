import {useLocation, useNavigate} from "react-router-dom";
import {
    proposedOrderPaymentDetailsType,
} from "@/lib/schema/proposed-order.ts";
import {useEffect, useMemo, useState} from "react";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import TokenService from "@/services/token.service.ts";
import {Input} from "@/components/ui/input.tsx";
import {Label} from "@/components/ui/label.tsx";
import {specialOrderMasterType, specialProductsType} from "@/lib/schema/special-order.ts";
import SpecialOrdersService from "@/services/orders/special-orders.service.tsx";
import {
    SpecialOrderDetailsDataTable
} from "@/components/modules/order/special-orders/details/special-order-details-data-table.tsx";
import {
    SPECIAL_ORDER_DETAIL_COLS
} from "@/components/modules/order/special-orders/details/special-order-details-columns.tsx";
import {ORDER_TYPE, USER_ROLES} from "@/lib/enums";
import {Button} from "@/components/ui/button.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {
    Dialog,
    DialogContent,
    DialogDescription, DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";
import {useUserStore} from "@/store/user.store.ts";
import ProposedOrdersService from "@/services/orders/proposed-orders.service.tsx";
import {
    SpecialOrderPaymentDataTable
} from "@/components/modules/order/special-orders/payments/special-order-payments-data-table.tsx";
import useSpecialOrderPaymentCols from "@/components/modules/order/special-orders/payments/special-order-payment-cols.tsx";
import OrderService from "@/services/orders/order.service.tsx";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert.tsx";
import moment from "moment";
import {exportToExcel} from "@/lib/helpers/export-to-xls.ts";

function calculateTotalValues(data: specialProductsType[]) {
    let totalValue = 0;

    data.forEach((item) => {
        totalValue += Number(item.TOT_VALUE);
    });

    return {
        totalValue
    };
}


const SpecialOrderDetailsPage=()=>{
    const location = useLocation();
    const navigate=useNavigate();
    const data:specialOrderMasterType = location.state;
    useEffect(()=>{
        if(!data){
            navigate(-1);
        }
    },[data])
    const {useFetchSpecialOrderProducts,useHandleSaveSpecialOrder}=SpecialOrdersService()
    const {useFetchProposedOrderPaymentDetails}=ProposedOrdersService()
    const {data:paymentDetails}=useFetchProposedOrderPaymentDetails({
        DOC_NO:data.DOCNO,
        DOC_TYPE:"SPECIAL"
    });
    const {mutate:saveOrder,isPending:isSaveOrderPending}=useHandleSaveSpecialOrder();
    const {userRole}=useUserStore()
    const {data:orderData,isLoading:isOrderDataLoading}=useFetchSpecialOrderProducts(data.DOCNO);
    const [orderState,setOrderState]=useState<specialProductsType[]>([]);
    const [paymentState,setPaymentState]=useState<proposedOrderPaymentDetailsType[]|undefined>()
    const {useHandleCancelOrder}=OrderService();
    const {mutate:handleCancelOrder,isPending:isHandleCancelOrderPending}=useHandleCancelOrder()
    useEffect(() => {
        if(orderData){
            setOrderState(orderData?.data)
        }
    }, [orderData]);
    const totals = useMemo(() => calculateTotalValues(orderState), [orderState]);
    const master=useMemo(()=>{
        if(!isOrderDataLoading&&orderData){
            return orderData.master;
        }

    },[orderData,isOrderDataLoading])
    useEffect(() => {
        if(paymentDetails){
            setPaymentState(paymentDetails.data)
        }
    }, [paymentDetails]);

    const date2 = moment(master?.CONFIRM_DATE);
    const paymentDate=moment(master?.PAYMENT_CONFIRM_DATE);
    const paymentDiff = date2.diff(paymentDate, 'days');

    const SPECIAL_ORDER_PAYMENT_COLS=useSpecialOrderPaymentCols(paymentState,setPaymentState);
  
    if(isOrderDataLoading){
        return <LoadingPage/>
    }


    return(
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="w-full m-auto gap-8">
                    <div className="col-span-5 xl:col-span-3">
                        <div
                            className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Special Orders
                                </h3>
                            </div>
                            {paymentDiff>0&&<Alert variant={"destructive"} className={"w-4/5 m-auto p-4 mt-4"}>
                                <AlertTitle>Heads up!</AlertTitle>
                                <AlertDescription>
                                    Confirmation Date Vs Payment Date {paymentDiff} Days
                                </AlertDescription>
                            </Alert>}
                            <div className="p-7 mb-2">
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
                                            <Label>Order #</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.DOCNO}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Order Date</Label>
                                            <Input disabled={true}
                                                   defaultValue={master?.TRN_DATE?.split("T")[0]}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                        <div className={"mt-2"}>
                                            <Label>Total Order Value</Label>
                                            <Input disabled={true}
                                                   value={Number(totals.totalValue).toLocaleString()}
                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
                                        </div>
                                    </div>
                                    <Tabs
                                        defaultValue={master?.CONFIRM && master?.CONFIRM === "YES" ? "payments" : "products"}
                                        className="w-full mt-6">
                                        <TabsList>
                                            <TabsTrigger value="products">Products</TabsTrigger>
                                            <TabsTrigger disabled={!master?.CONFIRM || master?.CONFIRM === "NO"}
                                                         value="payments">Payments</TabsTrigger>
                                        </TabsList>
                                        <TabsContent value="products">
                                            <Button className={"bg-primary text-white"} onClick={() => exportToExcel(orderState,`${master?.DOCNO}`)}>Export as Excel</Button>
                                            {!isOrderDataLoading &&
                                                <SpecialOrderDetailsDataTable columns={SPECIAL_ORDER_DETAIL_COLS}
                                                                              data={orderState || []}
                                                                              setData={setOrderState}/>}
                                            {userRole === USER_ROLES.DISTRIBUTOR && master?.CONFIRM==="NO"&&
                                                <div className={"flex items-center gap-x-4"}>
                                                    <Button onClick={() => {
                                                        saveOrder({
                                                            status: 5,
                                                            master: master,
                                                            document: orderState,
                                                            comp_code: TokenService.getCompany()?.COMP_CODE,
                                                            seq_id: "113",
                                                            REMARKS: 0,
                                                            IS_DOWNLOAD: "NO"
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
                                                                    This action cannot be undone. This will mark your
                                                                    order as completed and cant be modified
                                                                </DialogDescription>
                                                            </DialogHeader>
                                                            <DialogFooter>
                                                                <Button className={"text-white"}
                                                                        type={"button"}>No</Button>
                                                                <Button className={"text-white"} type={"button"}
                                                                        onClick={() => {
                                                                            saveOrder({
                                                                                master: master,
                                                                                status: 1,
                                                                                comp_code: TokenService.getCompany()?.COMP_CODE || "",
                                                                                seq_id: "113"
                                                                            })
                                                                        }}>{!isSaveOrderPending ? "Yes" :
                                                                    <DefaultLoader/>}</Button>
                                                            </DialogFooter>
                                                        </DialogContent>
                                                    </Dialog>
                                                </div>}
                                        </TabsContent>
                                        <TabsContent value="payments">
                                            {paymentDetails &&paymentState&&
                                                <SpecialOrderPaymentDataTable columns={SPECIAL_ORDER_PAYMENT_COLS}
                                                                              data={paymentState}
                                                                              netAmount={totals.totalValue}
                                                                              setData={setPaymentState} master={data}/>}
                                        </TabsContent>
                                    </Tabs>
                                </div>

                                <div className={"flex justify-center items-center"}>
                                    {userRole === USER_ROLES.ADMIN &&master?.CONFIRM==="NO"&&
                                        <Button disabled={isHandleCancelOrderPending} onClick={() => {
                                            handleCancelOrder({
                                                doc_no: master?.DOCNO || "",
                                                doc_type: ORDER_TYPE.SPECIAL
                                            })
                                        }} className={"text-white m-4"}>
                                            {isHandleCancelOrderPending ? <DefaultLoader/> : "Cancel Order"}
                                        </Button>}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
export default SpecialOrderDetailsPage;