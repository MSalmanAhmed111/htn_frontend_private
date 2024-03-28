import {useLocation, useNavigate} from "react-router-dom";
import {proposedOrderType} from "@/lib/schema/proposed-order.ts";
import {useEffect} from "react";
import ProposedOrderService from "@/services/proposed-orders.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {MONTHS} from "@/lib/constants";
import {
    ProposedOrderDetailsDataTable
} from "@/components/modules/order/proposed-orders/details/proposed-order-details-data-table.tsx";
import {
    PROPOSED_ORDER_DETAILS_COLS
} from "@/components/modules/order/proposed-orders/details/proposed-order-details-columns.tsx";
import {z} from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import TokenService from "@/services/token.service.ts";
import {Input} from "@/components/ui/input.tsx";

const updateOrderSchema=z.object({
    company_name:z.string(),
    dist_name:z.string(),
    seq_id:z.string(),
    trn_date:z.string(),
    confirm_date:z.string(),
    mon:z.string(),
    actual_quantity:z.string(),
    actual_amount:z.string(),
    proposed_quantity:z.string(),
    proposed_amount:z.string(),
    diff_quantity:z.string(),
    diff_amount:z.string()
})

const ProposedOrderDetailsPage=()=>{
    const location = useLocation();
    const navigate=useNavigate();
    const data:proposedOrderType = location.state;
    const company=TokenService.getCompany();
    console.log(data)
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
    const {useFetchOrderProducts}=ProposedOrderService();
    const {data:orderData,isLoading:isOrderDataLoading}=useFetchOrderProducts(payload);
    const onSubmit=(data:z.infer<typeof updateOrderSchema>)=>{
       console.log(data)
    }
    const form = useForm<z.infer<typeof updateOrderSchema>>({
        resolver: zodResolver(updateOrderSchema),
        defaultValues:{
            company_name: company?.COMP_DESC,
            seq_id: data.SEQ_ID,
            trn_date: data.TRN_DATE||"",
            confirm_date:data.CONFIRM_DATE||"",
            mon:data.MON
        }
    })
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
                                    Proposed Orders
                                </h3>
                            </div>
                            <div className="p-7 ">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className={"w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="company_name"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Company Name </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Company Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="dist_name"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Distributor Name </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Distributor Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="mon"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Months </FormLabel>
                                                        <FormControl>
                                                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                                <FormControl>
                                                                    <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                        <SelectValue  placeholder="Select Order Status" />
                                                                    </SelectTrigger>
                                                                </FormControl>
                                                                <SelectContent>
                                                                    {MONTHS.map((el,index)=>{
                                                                        return(
                                                                            <SelectItem key={index} value={el.number.toString()}>{el.name}</SelectItem>
                                                                        )
                                                                    })}
                                                                </SelectContent>
                                                            </Select>
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="seq_id"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Order </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"number"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Order" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="trn_date"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Order Date </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Company Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="confirm_date"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Last Order Confirmed Date </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Confirmed Date" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />

                                        </div>
                                        {!isOrderDataLoading&&<ProposedOrderDetailsDataTable columns={PROPOSED_ORDER_DETAILS_COLS} data={orderData?.data||[]}/>}

                                        <div className={"text-zinc-900 mt-6 mb-6"}>
                                            <h2 className={"text-2xl font-bold"}>Order Details</h2>
                                            <div
                                                className={"w-full mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-4"}>
                                                <FormField
                                                    control={form.control}
                                                    name="actual_quantity"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Total Actual Quantity </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={'number'}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Actual Quantity" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="actual_amount"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Total Actual Amount </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={"number"}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Actual Amount" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="proposed_quantity"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Total Proposed Quantity </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={"number"}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Proposed Quantity" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="proposed_amount"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Total Proposed Amount </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={"number"}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Proposed Amount" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="diff_quantity"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Difference Quantity </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={"number"}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Difference Quantity" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="diff_amount"
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Difference Amount </FormLabel>
                                                            <FormControl>
                                                                <Input
                                                                    type={"number"}
                                                                    className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                    placeholder="Difference Amount" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />

                                            </div>
                                        </div>

                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </DashboardLayout>
    )
}
export default ProposedOrderDetailsPage;