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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import {useFieldArray, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/components/ui/input.tsx";
import {bankDetailsSchema, fetchBankProfileApiResponse} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import {toast} from "sonner";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useEffect, useState} from "react";
import {DataTable} from "@/components/ui/data-table.tsx";
import {BANK_COLS} from "@/components/modules/profile/bank/bank-columns.tsx";
import tokenService from "@/services/token.service.ts";
import {useProfileStore} from "@/store/profile.store.ts";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {useLocation, useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";



const BankDetailsForm = ({bank}:{bank:fetchBankProfileApiResponse|undefined}) => {
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const payload={
        COMP_CODE:"002",
        userID:user?.data.userID
    }
    const form = useForm<z.infer<typeof bankDetailsSchema>>({
        resolver: zodResolver(bankDetailsSchema),
        defaultValues:{
            data:bank?bank.data.map((el)=>{
                return{
                    bank_name: el.BANK_NAME,
                    branch_name: el.BRANCH_NAME,
                    account_number:el.ACCOUNT_NUMBER,
                    city:el.CITY||""
                }
            }):[{bank_name: "",branch_name:"",city:"",account_number:""}],
            comp_code: payload.COMP_CODE,
            userID: payload.userID
        }
    })
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "data"
    });
    const {useHandleCreateBank}=ProfileService();
    const {mutate:handleCreateBank,isPending:isHandleCreateBankPending,isSuccess:isHandleBankAddSuccess}=useHandleCreateBank();
    const banks=form.watch("data");

    function onSubmit(data: z.infer<typeof bankDetailsSchema>) {
        handleCreateBank(data);
    }
    const {pathname}=useLocation();
    const navigate=useNavigate();

    const [isEdit,setIsEdit]=useState(pathname === ROUTE_PATHS.PROFILE_VERIFY);
    useEffect(() => {
        if(isHandleBankAddSuccess){
            if(pathname===ROUTE_PATHS.PROFILE_VERIFY){
                navigate(ROUTE_PATHS.LICENSE_VERIFY)
            }
            else{
                setIsEdit(false);
            }
        }
    }, [isHandleBankAddSuccess]);

    const {step,setStep}=useProfileStore();
    const {useFetchGetBankDetails}=ProposedOrderService();
    const {data:bankData,isLoading:isBankDataLoading}=useFetchGetBankDetails();
     if(isBankDataLoading){
         return <LoadingPage/>
     }
    return (
        <div className="w-full mx-auto">
            {!isEdit &&userRole===USER_ROLES.DISTRIBUTOR&& <button
                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                type="button"
                onClick={() => setIsEdit(!isEdit)}
            >
                Edit Banks
            </button>}
            {!isEdit && bank && <div className={"m-auto"}>
                <DataTable columns={BANK_COLS} data={bank?.data}/>
            </div>}
            {isEdit &&userRole===USER_ROLES.DISTRIBUTOR&& <div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div
                            className="flex justify-between items-center w-full border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                Bank Details
                            </h3>
                           <button
                                onClick={() => {
                                    if (banks.length < 3) {
                                        append({bank_name: "", branch_name: "", city: "", account_number: ""})
                                    } else {
                                        toast("Max 3 Banks Can Be Added")
                                    }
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
                                                <h4 className={"text-zinc-900 font-semibold text-lg mb-4"}>Bank
                                                    # {index + 1}</h4>
                                                <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.bank_name`)}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Bank Name</FormLabel>
                                                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                                                    <FormControl>
                                                                        <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                            <SelectValue placeholder="Select Bank" />
                                                                        </SelectTrigger>
                                                                    </FormControl>
                                                                    <SelectContent>
                                                                        {bankData?.data.map((el,index)=>{
                                                                            return(
                                                                                <SelectItem key={index} value={el.BANK_NAME}>{el.BANK_NAME}</SelectItem>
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
                                                        {...form.register(`data.${index}.branch_name`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Branch Name </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Branch Name" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.city`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>City </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="City" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />

                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.account_number`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Account Number</FormLabel>
                                                                <FormControl>
                                                                    <Input type={"text"}
                                                                           className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                           placeholder="Account Number" {...field} />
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
                                            {isHandleCreateBankPending ? <DefaultLoader/> : "Save"}
                                        </button>
                                    </div>
                                </form>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>}
            {!isEdit&&<button
                onClick={()=>setStep(step-1)}
                className="flex mt-4 justify-center rounded bg-zinc-900 text-white border border-black px-6 py-2 font-medium  hover:bg-opacity-90"
                type="button"
            >
                Back
            </button>}
        </div>
    );
};

export default BankDetailsForm;
