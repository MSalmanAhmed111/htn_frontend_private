
import {z} from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {Input} from "@/components/ui/input";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import ProductService from "@/services/product.service.tsx";
import TokenService from "@/services/token.service.ts";
import {ClaimsProductsDataTable} from "@/components/modules/claims/claims-product-data-table.tsx";
import {CLAIM_PRODUCTS_COLS} from "@/components/modules/claims/claim-product-columns.tsx";
import {useEffect, useState} from "react";
import {claimProductType} from "@/lib/schema/products.ts";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {claimMasterSchema} from "@/lib/schema/claims.ts";
import ClaimsService from "@/services/claims.service.tsx";
import {useSearchParams} from "react-router-dom";




const AddClaimForm = () => {
    const [searchParams]=useSearchParams();
    const trn=searchParams.get("id");

    const {useFetchClaimProducts}=ProductService();
    const {data:products,isLoading:isProductsPending}=useFetchClaimProducts({comp_code:TokenService.getCompany()?.COMP_CODE||""});
    const [productState,setProductState]=useState<claimProductType[]>([]);

    const {useHandleSaveClaim,useFetchClaimTypes,useFetchClaimDetails}=ClaimsService();
    const {mutate:handleSaveClaim,isPending:isHandleSaveClaimPending}=useHandleSaveClaim();
    const {data:claimTypeData}=useFetchClaimTypes();
    const {data:claimDetail,isLoading:isClaimDetailLoading}=useFetchClaimDetails(trn);
    function onSubmit(data: z.infer<typeof claimMasterSchema>) {
       handleSaveClaim({
           master:{...data},
           details:productState,
           comp_code:TokenService.getCompany()?.COMP_CODE||"",
           order_status:2
       })
    }
    useEffect(() => {
        // if(products){
        //    setProductState(products.data)
        // }
        if(trn){
            setProductState(claimDetail?.data?.detail)
        }
        else{
            setProductState(products?.data)
        }
    }, [claimDetail,products]);
    const form = useForm<z.infer<typeof claimMasterSchema>>({
        resolver: zodResolver(claimMasterSchema),
        defaultValues:{
            TRN_DATE:claimDetail?.data?.master?.TRN_DATE||"",
            TRN_NO:claimDetail?.data?.master?.TRN_NO.toString()||"",
            CLAIMTYPE:claimDetail?.data?.master?.CLAIMTYPE||"",
            TRACKING_NUMBER:claimDetail?.data.master?.TRACKING_NUMBER||"",
            COURIER_AGENT:claimDetail?.data?.master?.COURIER_AGENT||"",
            REMARKS:claimDetail?.data?.master?.REMARKS||""
        }
    })
    if(isProductsPending||isClaimDetailLoading){
        return (
            <DashboardLayout>
                <LoadingPage/>
            </DashboardLayout>
        )
    }
    return (
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="flex justify-center items-center">
                    <div className="w-full max-w-[800px]">
                        <div
                            className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Add Claim
                                </h3>
                            </div>
                            <div className="p-7">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="TRN_DATE"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Order Date </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Order Date" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                                <FormField
                                                    control={form.control}
                                                    name="CLAIMTYPE"
                                                    render={({ field }) => (
                                                        <FormItem className={"mb-4"}>
                                                            <FormLabel>Claim Type</FormLabel>
                                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                                <FormControl>
                                                                    <SelectTrigger                                                                 className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    >
                                                                        <SelectValue placeholder="Select Claim Type" />
                                                                    </SelectTrigger>
                                                                </FormControl>
                                                                <SelectContent>
                                                                    {claimTypeData?.data.map((el,index)=>{
                                                                        return(
                                                                            <SelectItem key={index} value={el.code}>{el.name}</SelectItem>
                                                                        )
                                                                    })}
                                                                </SelectContent>
                                                            </Select>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            <FormField
                                                control={form.control}
                                                name="COURIER_AGENT"
                                                render={({field}) => (
                                                    <FormItem className={'mt-4 mb-5.5'}>
                                                        <FormLabel>Courier Agent </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Courier Agent" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="TRACKING_NUMBER"
                                                render={({field}) => (
                                                    <FormItem className={'mt-4 mb-5.5'}>
                                                        <FormLabel>Tracking No. # </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Tracking No. #" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="REMARKS"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Remarks </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Remarks" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="flex justify-between gap-4.5">
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                Add Claim
                                            </button>
                                        </div>
                                        <ClaimsProductsDataTable columns={CLAIM_PRODUCTS_COLS} data={productState||[]} setData={setProductState}/>
                                    </form>
                                </Form>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>

    );
};

export default AddClaimForm;