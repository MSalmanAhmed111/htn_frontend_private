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
import {useFieldArray, useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/components/ui/input";
import {
    businessTurnoverSchema,
    fetchAllBusinessTurnoverApiResponse,
} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import {toast} from "sonner";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";


const details={
    COMP_CODE:"002",
    USER_ID:"pharmalink",
}
const BusinessTurnoverForm = ({turnover}:{turnover:fetchAllBusinessTurnoverApiResponse|undefined}) => {
    const form = useForm<z.infer<typeof businessTurnoverSchema>>({
        resolver: zodResolver(businessTurnoverSchema),
        defaultValues:{
            data:turnover?turnover.data.map((el)=>{
                return{
                    bank_name: el.BANK_NAME,
                    branch_name: el.BRANCH_NAME,
                    account_number:el.ACCOUNT_NUMBER,
                    city:""
                }
            }):[{bank_name: "",branch_name:"",city:"",account_number:""}],
            comp_code: details.COMP_CODE,
            userID: details.USER_ID
        }
    })
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "data"
    });
    const {useHandleCreateBusinessTurnover}=ProfileService();
    const {mutate:handleCreateBank,isPending:isHandleCreateBankPending}=useHandleCreateBusinessTurnover();
    const banks=form.watch("data");

    function onSubmit(data: z.infer<typeof businessTurnoverSchema>) {
        handleCreateBank(data);
    }
    return (
        <div className="w-full mx-auto">
            <div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="flex justify-between items-center w-full border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                Business Turnover Details
                            </h3>
                            <button
                                onClick={()=>{
                                    if(banks.length<3) {
                                        append({bank_name: "",branch_name:"",city:"",account_number:""})
                                    }
                                    else {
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
                                                <h4 className={"text-zinc-900 font-semibold text-lg mb-4"}>Bank # {index+1}</h4>
                                                <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.bank_name`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Bank Name </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Bank Name" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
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

                                    <div className="flex justify-end gap-4.5">
                                        <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isHandleCreateBankPending?<DefaultLoader/>:"Save & Next"}
                                        </button>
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

export default BusinessTurnoverForm;

