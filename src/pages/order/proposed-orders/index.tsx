import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import {orderSearchSchema} from "@/lib/schema/proposed-order.ts";
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form.tsx";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {MONTHS} from "@/lib/constants";
import TokenService from "@/services/token.service.ts";
import {useEffect} from "react";
import ProposedOrdersService from "@/services/orders/proposed-orders.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {PROPOSED_ORDER_COLS} from "@/components/modules/order/proposed-orders/proposed-order-columns.tsx";
import {ProposedOrderDataTable} from "@/components/modules/order/proposed-orders/proposed-order-data-table.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {USER_ROLES} from "@/lib/enums";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";
export enum DOC_STATUS{
    UNCONFIRMED='N',
    CONFIRMED='Y'
}

const ProposedOrders=()=>{
    const company=TokenService.getCompany();
    const user=TokenService.getUser();
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })
    const {userRole}=useUserStore();
    const form = useForm<z.infer<typeof orderSearchSchema>>({
        resolver: zodResolver(orderSearchSchema),
        defaultValues:{
            distributor_data: []
        }
    })
    const {useHandleSearchOrders}=ProposedOrdersService()
    const {data:searchResults,mutate:handleSearch,isPending:isSearchPending}=useHandleSearchOrders();
    useEffect(()=>{
        if(user&&user?.data?.code&&userRole===USER_ROLES.DISTRIBUTOR){
            form.setValue("dist_code",user.data.code)
        }
        if(user&&user?.data?.userType){
            form.setValue("userType",user.data.userType)
        }
        if(company&&company.COMP_CODE){
            form.setValue("comp_code",company.COMP_CODE)
        }
    },[company,user])
    const onSubmit=(data:z.infer<typeof orderSearchSchema>)=>{
        handleSearch(data);
    }
    return(
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="max-w-[800px] m-auto gap-8">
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
                                        <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="docstatus"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Order Status</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select Order Status" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value={DOC_STATUS.UNCONFIRMED}>Un Confirmed</SelectItem>
                                                                <SelectItem value={DOC_STATUS.CONFIRMED}>Confirmed</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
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
                                                                    <SelectTrigger>
                                                                        <SelectValue placeholder="Select Order Status" />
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
                                                name="year"
                                                render={({ field }) => (
                                                    <FormItem>
                                                        <FormLabel>Year</FormLabel>
                                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger>
                                                                    <SelectValue placeholder="Select Year" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                <SelectItem value={"24"}>2024</SelectItem>
                                                                <SelectItem value={"23"}>2023</SelectItem>
                                                                <SelectItem value={"22"}>2022</SelectItem>
                                                                <SelectItem value={"21"}>2021</SelectItem>
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            {userRole===USER_ROLES.ADMIN&&distributorData&&distributorData.data&&
                                                <FormField
                                                    control={form.control}
                                                    name="dist_code"
                                                    render={({ field }) => (
                                                        <FormItem className="flex flex-col mt-2">
                                                            <FormLabel>Distributor</FormLabel>
                                                            <Popover>
                                                                <PopoverTrigger asChild>
                                                                    <FormControl>
                                                                        <Button
                                                                            variant="outline"
                                                                            role="combobox"
                                                                            className={cn(
                                                                                " justify-between",
                                                                                !field.value && "text-muted-foreground"
                                                                            )}
                                                                        >
                                                                            {field.value&&field.value!=="-1 "
                                                                                ? distributorData?.data.find(
                                                                                    (el) => el.CODE === field.value
                                                                                )?.NAME
                                                                                : "Select distributor"}
                                                                            <ChevronsUp className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                                                                        </Button>
                                                                    </FormControl>
                                                                </PopoverTrigger>
                                                                <PopoverContent className="p-0">
                                                                    <Command>
                                                                        <CommandList>
                                                                            <CommandInput placeholder="Search distributor..." />
                                                                            <CommandEmpty>No Distributor found.</CommandEmpty>
                                                                            <CommandGroup>
                                                                                {distributorData?.data.map((dist) => (
                                                                                    <CommandItem
                                                                                        key={dist.CODE}
                                                                                        value={dist.USER_ID}
                                                                                        onSelect={(currentValue) => {
                                                                                            const dist=distributorData?.data.find((el)=>el.USER_ID===currentValue)?.CODE
                                                                                            form.setValue("dist_code", currentValue === field.value ? "" : dist||"")
                                                                                        }}
                                                                                    >
                                                                                        <Check
                                                                                            className={cn(
                                                                                                "mr-2 h-4 w-4",
                                                                                                dist.CODE === field.value
                                                                                                    ? "opacity-100"
                                                                                                    : "opacity-0"
                                                                                            )}
                                                                                        />
                                                                                        {dist.NAME}
                                                                                    </CommandItem>
                                                                                ))}
                                                                            </CommandGroup>
                                                                        </CommandList>

                                                                    </Command>
                                                                </PopoverContent>
                                                            </Popover>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />}
                                        </div>

                                        <div className="flex justify-end mt-2 gap-4.5">
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                {isSearchPending?<DefaultLoader/>:"Search"}
                                            </button>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>
                </div>
                {isSearchPending?<LoadingPage/>:<>
                    {searchResults&&<ProposedOrderDataTable columns={PROPOSED_ORDER_COLS} data={searchResults?.data}/>}
                </>}
            </div>
        </DashboardLayout>
    )
}
export default ProposedOrders;