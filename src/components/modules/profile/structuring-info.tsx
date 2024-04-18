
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
import {Input} from "@/components/ui/input";
import {
    structuringFormSchema,
    structuringType
} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useProfileStore} from "@/store/profile.store.ts";
import {useEffect} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import tokenService from "@/services/token.service.ts";
import TokenService from "@/services/token.service.ts";



const StructuringInfoForm = ({info}:{info:structuringType|undefined}) => {
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const company=TokenService.getCompany();
    const form = useForm<z.infer<typeof structuringFormSchema>>({
        resolver: zodResolver(structuringFormSchema),
        defaultValues:{
            userID:user?.data.userID,
            comp_code:company?.COMP_CODE??"002",
            no_of_bricks:Number(info?.data[0].sales_structure?.no_of_bricks)??0,
            no_of_pharmacies: Number(info?.data[0].sales_structure?.no_of_pharnacies)??0,
            no_delivery_man: Number(info?.data[0].sales_structure?.no_delivery_man)??0,
            distributor_coverage: info?.data[0].sales_structure?.distributor_coverage??"",
            order_brookers: Number(info?.data[0].sales_structure?.order_brookers)??0,
            merge_ord_broker:Number(info?.data[0].sales_structure?.merge_ord_broker)??0,
            vehicles:{
                vans:Number(info?.data[0]?.vehicles?.VANS)??0,
                three_wheelers: Number(info?.data[0]?.vehicles?.THREE_WHEELERS)??0,
                bikes: Number(info?.data[0]?.vehicles?.BIKES)??0
            }
        }
    })
    const {useHandleSaveStructuringInfo}=ProfileService();
    const {mutate:handleSaveStructuring,isPending:isHandleSaveStructuringPending,isSuccess}=useHandleSaveStructuringInfo();
    function onSubmit(data: z.infer<typeof structuringFormSchema>) {
        handleSaveStructuring(data);
    }
    const {step,setStep}=useProfileStore();
    useEffect(() => {
        if(isSuccess){
            setStep(step+1);
        }
    }, [isSuccess]);

    return (
        <div className="w-full mx-auto">
            <div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-bold text-base text-primary dark:text-white">
                                Hilton Structure Information
                            </h3>
                        </div>
                        <div className="p-7 ">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
                                    <div className={"w-full flex flex-col md:grid md:grid-cols-2 gap-x-4"}>
                                        <FormField
                                            control={form.control}
                                            name="no_of_bricks"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>No. Of Bricks </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            value={field.value}
                                                            max={9999}
                                                            min={0}
                                                            type={"number"}
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="No. Of Bricks" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="no_of_pharmacies"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>No. Of Pharmacies </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            value={field.value}
                                                            type={"number"}
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="No. Of Pharmacies" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                            <FormField
                                                control={form.control}
                                                name="distributor_coverage"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Distributor Coverage </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                disabled={userRole === USER_ROLES.ADMIN}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Distributor Coverage" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />

                                        <FormField
                                            control={form.control}
                                            name="order_brookers"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>No. Of Dedicated Order Brookers</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               value={field.value}
                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="Dedicated Order Brookers" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="merge_ord_broker"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>No. Of Merged Order Brookers</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               value={field.value}
                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="Merged Order Brookers" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="no_delivery_man"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>No. Of Deliverymen</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="No. Of Deliverymen" value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />

                                        <div className={"col-span-2 w-full"}>
                                            <div className={"flex justify-between"}>
                                                <h2 className={"font-semibold text-zinc-900"}>Proprietor Details</h2>
                                            </div>
                                                    <div className={"flex flex-col md:grid md:grid-cols-3 gap-4"}>
                                                        <FormField
                                                            control={form.control}
                                                            name={`vehicles.three_wheelers`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>No. Of Three Wheelers</FormLabel>
                                                                    <FormControl>
                                                                        <Input type={"number"}
                                                                               max={9999}
                                                                               min={0}
                                                                               value={field.value}
                                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                               placeholder="No Of Three Wheelers" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`vehicles.vans`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>No. Of Vans</FormLabel>
                                                                    <FormControl>
                                                                        <Input type={"number"}
                                                                               max={9999}
                                                                               min={0}
                                                                               value={field.value}
                                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                               placeholder="No. Of Vans" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`vehicles.bikes`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>No. Of Bikes</FormLabel>
                                                                    <FormControl>
                                                                        <Input type={"number"}
                                                                               max={9999}
                                                                               value={field.value}
                                                                               min={0}
                                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                               placeholder="No. Of Bikes" onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    </div>
                                        </div>

                                    </div>

                                    <div className="flex justify-between items-center gap-4.5">
                                        <button
                                            onClick={() => setStep(step - 1)}
                                            className="flex mt-4 justify-center rounded bg-zinc-900 text-white border border-black px-6 py-2 font-medium  hover:bg-opacity-90"
                                            type="button"
                                        >
                                            Back
                                        </button>
                                        {userRole === USER_ROLES.DISTRIBUTOR && <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isHandleSaveStructuringPending ? <DefaultLoader/> : "Save & Next"}
                                        </button>}

                                        {userRole === USER_ROLES.ADMIN && <button
                                            onClick={() => setStep(step + 1)}
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="button"
                                        >
                                            Next
                                        </button>}

                                    </div>
                                </form>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StructuringInfoForm;
