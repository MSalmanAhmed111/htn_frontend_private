"use client";
import {z} from "zod";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form.tsx";
import {useFieldArray, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/components/ui/input.tsx";
import {
    businessTurnoverSchema,
    fetchAllBusinessTurnoverApiResponse,
} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import TokenService from "@/services/token.service.ts";
import {useEffect, useState} from "react";
import {DataTable} from "@/components/ui/data-table.tsx";
import {TURNOVER_COLS} from "@/components/modules/profile/turnover/turnover-columns.tsx";
import {useProfileStore} from "@/store/profile.store.ts";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {useLocation} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";



const BusinessTurnoverForm = ({turnover}:{turnover:fetchAllBusinessTurnoverApiResponse|undefined}) => {
    const {pathname}=useLocation();
    const form = useForm<z.infer<typeof businessTurnoverSchema>>({
        resolver: zodResolver(businessTurnoverSchema),
        defaultValues:{
            data:turnover?turnover.data.map((el)=>{
                return{
                    sales:el.sales,
                    startup_date: el.startup_date.substring(0,10),
                    company_name:el.company_name
                }
            }):[{sales: [
                    {
                        year:2021,
                        sale:0
                    },
                    {
                        year:2022,
                        sale:0
                    },
                    {
                        year:2023,
                        sale:0
                    },
                    {
                        year:2024,
                        sale:0
                    },
                    {
                        year:2025,
                        sale:0
                    },
                    {
                        year:2026,
                        sale:0
                    }
                ],startup_date:"",company_name:""}],
            comp_code: TokenService.getCompany()?.COMP_CODE||"002",
            userID: TokenService.getUser()?.data.userID||" "
        }
    })
    const banks=form.watch("data")
    console.log(banks,"lala")
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "data"
    });
    const {useHandleCreateBusinessTurnover}=ProfileService();
    const {mutate:handleCreateTurnover,isPending:isHandleCreateTurnoverPending,isSuccess:isHandleCreateTurnoverSuccess}=useHandleCreateBusinessTurnover();

    function onSubmit(data: z.infer<typeof businessTurnoverSchema>) {
        handleCreateTurnover(data);
    }

    const [isEdit,setIsEdit]=useState(pathname===ROUTE_PATHS.PROFILE_VERIFY);
    useEffect(() => {
        if(isHandleCreateTurnoverSuccess){
            if(pathname===ROUTE_PATHS.PROFILE_VERIFY){
                setStep(step+1);
            }
           else{
                setIsEdit(false);
            }
        }
    }, [isHandleCreateTurnoverSuccess]);
    const {step,setStep}=useProfileStore()
    const {userRole}=useUserStore();
    return (
        <div className="w-full mx-auto">
            {!isEdit&&userRole===USER_ROLES.DISTRIBUTOR && <button
                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                type="button"
                onClick={() => setIsEdit(!isEdit)}
            >
                Edit Turnover
            </button>}
            {!isEdit && turnover && <div className={"m-auto"}>
                <DataTable columns={TURNOVER_COLS} data={turnover?.data||[]}/>
            </div>}
            {isEdit&&<div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="flex justify-between items-center w-full border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                Business Turnover Details
                            </h3>
                            <button
                                onClick={()=>{
                                        append(
                                            {sales: [
                                                    {
                                                        year:2021,
                                                        sale:0
                                                    },
                                                    {
                                                        year:2022,
                                                        sale:0
                                                    },
                                                    {
                                                        year:2023,
                                                        sale:0
                                                    },
                                                    {
                                                        year:2024,
                                                        sale:0
                                                    },
                                                    {
                                                        year:2025,
                                                        sale:0
                                                    },
                                                    {
                                                        year:2026,
                                                        sale:0
                                                    }
                                                ],startup_date:"",company_name:""}
                                        );
                                }}
                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                type="button"
                            >
                                Add
                            </button>
                        </div>
                        <div className="p-7 ">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
                                    {fields.map((_, index) => {
                                        return (
                                            <div key={index} className={"w-full"}>
                                                <h4 className={"text-zinc-900 font-semibold text-lg mb-4"}>Business # {index+1}</h4>
                                                <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.company_name`)}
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
                                                        {...form.register(`data.${index}.sales.0.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2021 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2021`} value={field.value} onChange={(e)=>{
                                                                        field.onChange(Number(e.target.value))
                                                                    }} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.sales.1.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2022 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2022`} value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.sales.2.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2023 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2023`} value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.sales.3.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2024 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2024`} value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.sales.4.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2025 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2025`} value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.sales.5.sale`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Sales 2026 </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder={`Sale 2026`} value={field.value} onChange={(e)=>field.onChange(Number(e.target.value))} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.startup_date`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Startup Date </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"date"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Startup Date" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                </div>
                                            </div>

                                        )
                                    })}

                                    <div className="flex justify-between gap-4.5">
                                        {pathname!==ROUTE_PATHS.PROFILE_VERIFY&&<button
                                            className="flex justify-center rounded bg-zinc-900 text-white px-6 py-2 font-medium hover:bg-opacity-90"
                                            type="button"
                                            onClick={() => setIsEdit(false)}
                                        >
                                            Back To View Mode
                                        </button>}
                                        <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isHandleCreateTurnoverPending ? <DefaultLoader/> : "Save"}
                                        </button>
                                    </div>
                                </form>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>}
            {!isEdit&&<div className={"flex items-center gap-2"}>
                <button
                    onClick={()=>setStep(step-1)}
                    className="flex mt-4 justify-center rounded bg-zinc-900 text-white border border-black px-6 py-2 font-medium  hover:bg-opacity-90"
                    type="button"
                >
                    Back
                </button>
                <button
                    onClick={()=>setStep(step+1)}
                    className="flex mt-4 justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                    type="button"
                >
                    Next
                </button>
            </div>}
        </div>
    );
};

export default BusinessTurnoverForm;

