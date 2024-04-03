
"use client";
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
import {useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import {Checkbox} from "@/components/ui/checkbox.tsx";

const claimFormSchema=z.object({
    order_no:z.string(),
    order_date:z.string(),
    dist_name:z.string(),
    company_name:z.string(),
    claim_type:z.string(),
    status:z.array(z.string()),
    courier_agent:z.string(),
    tracking_no:z.string(),
    remarks:z.string()
})
const items = [
    {
        id: "comfirm",
        label: "Confirm",
    },
    {
        id: "transfered",
        label: "Transfered",
    }
] as const

const AddClaimForm = () => {
    const form = useForm<z.infer<typeof claimFormSchema>>({
        resolver: zodResolver(claimFormSchema),
        defaultValues:{
            status:[]
        }
    })

    function onSubmit(data: z.infer<typeof claimFormSchema>) {
       console.log(data);
    }
    const navigate=useNavigate();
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
                                                name="order_no"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Order No # </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Order No #" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="order_date"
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
                                            <div className={"col-span-2"}>
                                                <FormField
                                                    control={form.control}
                                                    name="claim_type"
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
                                                                    <SelectItem value="within">Within 6 Months</SelectItem>
                                                                    <SelectItem value="before">Before 6 Months</SelectItem>
                                                                </SelectContent>
                                                            </Select>
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name="status"
                                                    render={() => (
                                                        <FormItem>
                                                            {items.map((item) => (
                                                                <FormField
                                                                    key={item.id}
                                                                    control={form.control}
                                                                    name="status"
                                                                    render={({ field }) => {
                                                                        return (
                                                                            <FormItem
                                                                                key={item.id}
                                                                                className="flex  flex-row items-start space-x-3 space-y-0"
                                                                            >
                                                                                <FormControl>
                                                                                    <Checkbox
                                                                                        className={"text-white"}
                                                                                        checked={field.value?.includes(item.id)}
                                                                                        onCheckedChange={(checked) => {
                                                                                            return checked
                                                                                                ? field.onChange([...field.value, item.id])
                                                                                                : field.onChange(
                                                                                                    field.value?.filter(
                                                                                                        (value) => value !== item.id
                                                                                                    )
                                                                                                )
                                                                                        }}
                                                                                    />
                                                                                </FormControl>
                                                                                <FormLabel className="font-normal">
                                                                                    {item.label}
                                                                                </FormLabel>
                                                                            </FormItem>
                                                                        )
                                                                    }}
                                                                />
                                                            ))}
                                                            <FormMessage />
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>

                                            <FormField
                                                control={form.control}
                                                name="company_name"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5 mt-4'}>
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
                                                name="courier_agent"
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
                                                name="tracking_no"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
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
                                                name="remarks"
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
                                                onClick={() => navigate(ROUTE_PATHS.DRUG_LICENSE)}
                                                className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                                                type="button"
                                            >
                                                Close
                                            </button>
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                Add Claim
                                            </button>
                                        </div>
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