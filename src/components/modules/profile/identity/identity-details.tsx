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
import {fetchAllIdentitesApiResponse, identitySchema} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import tokenService from "@/services/token.service.ts";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select.tsx"
import {toast} from "sonner";
import {useEffect, useState} from "react";
import {useProfileStore} from "@/store/profile.store.ts";
import {DataTable} from "@/components/ui/data-table.tsx";
import {IDENTITY_COLS} from "@/components/modules/profile/identity/identity-columns.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {useLocation} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";

const IdentityDetailsForm = ({identity}:{identity:fetchAllIdentitesApiResponse|undefined}) => {
    const {userRole}=useUserStore();
    const {pathname}=useLocation();
    const user=tokenService.getUser();
    const payload={
        COMP_CODE:"002",
        userID:user?.data.userID
    }
    const form = useForm<z.infer<typeof identitySchema>>({
        resolver: zodResolver(identitySchema),
        defaultValues:{
            data:identity?identity.data.map((el)=>{
                return{
                    active_from: el.active_from,
                    dist: user?.data?.code,
                    numbers:el.numbers,
                    particulars:el.particulars,
                    strn_id: el.strn_id
                }
            }):[{particulars: "",active_from:"",numbers:"",dist:user?.data?.code}],
            comp_code: payload.COMP_CODE,
            userID: payload.userID
        }
    })
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "data"
    });
    const {useHandleCreateIdentity}=ProfileService();
    const {mutate:handleCreateIdentity,isPending:isHandleCreateIdentityPending,isSuccess:isHandleCreateIdentitySuccess}=useHandleCreateIdentity();
     const data=form.watch("data");
    function onSubmit(data: z.infer<typeof identitySchema>) {
        handleCreateIdentity(data);
    }
    const [isEdit,setIsEdit]=useState(pathname===ROUTE_PATHS.PROFILE_VERIFY);
    useEffect(() => {
        if(isHandleCreateIdentitySuccess){
            if(pathname===ROUTE_PATHS.PROFILE_VERIFY){
                setStep(step + 1);
            }
            else{
                setIsEdit(false);
            }

        }
    }, [isHandleCreateIdentitySuccess]);
    const {step,setStep}=useProfileStore();


    return (
        <div className="w-full mx-auto">
            {!isEdit &&userRole===USER_ROLES.DISTRIBUTOR&& <button
                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                type="button"
                onClick={() => setIsEdit(!isEdit)}
            >
                Edit Identity
            </button>}
            {!isEdit && identity && <div className={"m-auto"}>
                <DataTable columns={IDENTITY_COLS} data={identity?.data}/>
            </div>}
            {isEdit&&<div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="flex justify-between items-center w-full border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                CNIC / NTN / STRN Details
                            </h3>
                            <button

                                onClick={()=>{
                                    if(data.length<3) {
                                        append({particulars: "",active_from:"",numbers:"",dist:user?.data.code||"",strn_id:""})
                                    }
                                    else {
                                        toast("Max 3 Identity Can Be Added")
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
                                            <div className={"w-full"}>
                                                <h4 className={"text-zinc-900 font-semibold text-lg mb-4"}>Identity # {index+1}</h4>
                                                <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.particulars`)}
                                                        render={({ field }) => (
                                                            <FormItem>
                                                                <FormLabel>Particulars</FormLabel>
                                                                <Select onValueChange={(value)=>{
                                                                    if(value==="CNIC") {
                                                                        form.setValue(`data.${index}.strn_id`,"1")
                                                                    }
                                                                    if(value==="NTN") {
                                                                        form.setValue(`data.${index}.strn_id`,"2")
                                                                    }
                                                                    if(value==="STRN") {
                                                                        form.setValue(`data.${index}.strn_id`,"3")
                                                                    }
                                                                    field.onChange(value)
                                                                }} defaultValue={field.value}>
                                                                    <FormControl>
                                                                        <SelectTrigger className={"bg-gray"}>
                                                                            <SelectValue placeholder="Particulars" />
                                                                        </SelectTrigger>
                                                                    </FormControl>
                                                                    <SelectContent>
                                                                        <SelectItem value="CNIC">CNIC</SelectItem>
                                                                        <SelectItem value="NTN">NTN</SelectItem>
                                                                        <SelectItem value="STRN">STRN</SelectItem>
                                                                    </SelectContent>
                                                                </Select>
                                                                <FormMessage />
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.active_from`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Active From </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"date"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Branch Name" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.numbers`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Number </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Number" {...field} />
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
                                            {isHandleCreateIdentityPending ? <DefaultLoader/> : "Save & Next"}
                                        </button>
                                    </div>
                                </form>
                            </Form>
                        </div>
                    </div>
                </div>
            </div>}
            {!isEdit && <button
                onClick={() => setStep(step + 1)}
                className="flex mt-4 justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                type="button"
            >
                Next
            </button>}
        </div>
    );
};

export default IdentityDetailsForm;

