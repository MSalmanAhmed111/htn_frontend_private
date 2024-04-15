import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import ProductService from "@/services/product.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {SpecialOrderAddDataTable} from "@/components/modules/order/special-orders/add/special-order-add-data-table.tsx";
import {ADD_SPECIAL_ORDER_COLS} from "@/components/modules/order/special-orders/add/special-order-add-columns.tsx";
import {useEffect, useState} from "react";
import tokenService from "@/services/token.service.ts";
import {Button} from "@/components/ui/button.tsx";
import SpecialOrdersService from "@/services/orders/special-orders.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import TokenService from "@/services/token.service.ts";
import {specialProductsType} from "@/lib/schema/special-order.ts";


const AddSpecialOrder=()=>{
    const {useFetchCompanyProducts}=ProductService();
    const [orderState,setOrderState]=useState<specialProductsType[]>([]);
    const {useHandleSaveSpecialOrder}=SpecialOrdersService();
    const {mutate:saveSpecialOrder,isPending:isSpecialOrderPending}=useHandleSaveSpecialOrder();
    const company=tokenService.getCompany();
    const payload={
        comp_code:company?.COMP_CODE,
    }
    const {data:productData,isLoading:isProductDataLoading}=useFetchCompanyProducts(payload);
    console.log(productData,"s")
    useEffect(() => {
        if(productData){
            setOrderState(productData?.data)
        }
    }, [productData]);

    if(isProductDataLoading){
        return <LoadingPage/>
    }
    return(
        // <DashboardLayout>
        //
        //     <div
        //         className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
        //         <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
        //             <h3 className="font-medium text-black dark:text-white">
        //                 Proposed Orders
        //             </h3>
        //         </div>
        //         <div   className={"p-6 w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
        //             <div className={"mt-2"}>
        //                 <Label>Company Name</Label>
        //                 <Input disabled={true}
        //                        defaultValue={TokenService.getCompany()?.COMP_DESC}
        //                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
        //             </div>
        //             <div className={"mt-2"}>
        //                 <Label>Distributor Name</Label>
        //                 <Input disabled={true}
        //                        defaultValue={TokenService.getUser()?.data.userID}
        //                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}></Input>
        //             </div>
        //         </div>
        //
        //     </div>
        //     {productData &&
        //         <SpecialOrderAddDataTable columns={ADD_SPECIAL_ORDER_COLS} data={orderState} setData={setOrderState}/>}
        //     <Button onClick={() => {
        //         saveSpecialOrder({
        //             ...payload,
        //             status: 0,
        //             document: orderState
        //         });
        //     }} className={"mt-2 text-white"}>{isSpecialOrderPending ? <DefaultLoader/> : "Create Order"}</Button>
        // </DashboardLayout>

        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="w-full m-auto gap-8">
                    <div className="col-span-5 xl:col-span-3">
                        <div
                            className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Create A New Special Order
                                </h3>
                            </div>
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
                                    </div>
                                    {productData &&
                                                <SpecialOrderAddDataTable columns={ADD_SPECIAL_ORDER_COLS} data={orderState} setData={setOrderState}/>}
                                            <Button onClick={() => {
                                                saveSpecialOrder({
                                                    ...payload,
                                                    status: 0,
                                                    document: orderState,
                                                    master:{
                                                        DOCNO: "0",
                                                        TRN_DATE: new Date().toISOString(),
                                                        DIST: TokenService.getUser()?.data.code,
                                                        COMP_CODE: TokenService.getCompany()?.COMP_CODE,
                                                        REMARKS: 0,
                                                        COMP_DESC: TokenService.getCompany()?.COMP_DESC,
                                                        NAME: TokenService.getUser()?.data.userID,
                                                        IS_DOWNLOAD: "NO",
                                                    }
                                                });
                                            }} className={"mt-2 text-white"}>{isSpecialOrderPending ? <DefaultLoader/> : "Create Order"}</Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}
export default AddSpecialOrder;