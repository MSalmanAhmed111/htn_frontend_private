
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
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {Input} from "@/components/ui/input.tsx";
import {
    fetchAllStaffApiResponse,
    staffDetailsSchema
} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import tokenService from "@/services/token.service.ts";
import {useEffect, useState} from "react";
import {DataTable} from "@/components/ui/data-table.tsx";
import {STAFF_COLS} from "@/components/modules/profile/staff/staff-columns.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {useLocation} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import {useProfileStore} from "@/store/profile.store.ts";


export const STAFF_LIST=["Branch Manager","Business Manager","Operations Manager","Accounts/Claims Officer","IT Manager/Executive/Officer","Warehouse Manager/In Charge/Officer"]


const StaffDetailsForm = ({staff}:{staff:fetchAllStaffApiResponse|undefined}) => {
    const {pathname}=useLocation();
    const user=tokenService.getUser();
    const payload={
        COMP_CODE:"002",
        userID:user?.data.userID
    }
    const form = useForm<z.infer<typeof staffDetailsSchema>>({
        resolver: zodResolver(staffDetailsSchema),
        defaultValues:{
            data:staff?staff.data.map((el)=>{
                return{
                    contact_no: el.contact_no,
                    designation: el.designation,
                    nature_of_job:el.nature_of_job,
                    name_of_dist_team:el.name_of_dist_team
                }
            }):[{contact_no: "",designation:"",name_of_dist_team:"",nature_of_job:""}],
            comp_code: payload.COMP_CODE,
            userID: payload.userID
        }
    })
    // const {control}=form;
    // const { fields, append } = useFieldArray({
    //     control,
    //     name: "data"
    // });
    const {useHandleCreateStaff}=ProfileService();
    const {mutate:handleCreateStaff,isPending:isHandleCreateStaffPending,isSuccess:isHandleCreateStaffSuccess}=useHandleCreateStaff();

    function onSubmit(data: z.infer<typeof staffDetailsSchema>) {
        handleCreateStaff(data);
    }
    const [isEdit,setIsEdit]=useState(pathname===ROUTE_PATHS.PROFILE_VERIFY);
    useEffect(() => {
        if(isHandleCreateStaffSuccess){
            if(pathname===ROUTE_PATHS.PROFILE_VERIFY){
                setStep(step + 1);
            }
            else{
                setIsEdit(false);
            }
        }
    }, [isHandleCreateStaffSuccess]);
    const {userRole}=useUserStore();
    const {step,setStep}=useProfileStore()
    return (
        <div className="w-full mx-auto">
            {!isEdit&&userRole===USER_ROLES.DISTRIBUTOR && <button
                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                type="button"
                onClick={() => setIsEdit(!isEdit)}
            >
                Edit Staff
            </button>}
            {!isEdit && staff && <div className={"m-auto"}>
                <DataTable columns={STAFF_COLS} data={staff?.data.filter((el=>el.name_of_dist_team!==null&&el.name_of_dist_team!==""))||[]}/>
            </div>}
            {isEdit&&<div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="flex justify-between items-center w-full border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                Bank Details
                            </h3>
                            {/*<button*/}
                            {/*    onClick={()=>{*/}
                            {/*        append({contact_no: "",designation:"",name_of_dist_team:"",nature_of_job:""})*/}
                            {/*    }}*/}
                            {/*    className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"*/}
                            {/*    type="button"*/}
                            {/*>*/}
                            {/*    Add*/}
                            {/*</button>*/}
                        </div>
                        <div className="p-7 ">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
                                    {STAFF_LIST.map((el, index) => {
                                        return (
                                            <div key={index} className={"w-full"}>
                                                <h4 className={"text-zinc-900 font-semibold text-lg mb-4"}>{el}</h4>
                                                <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.name_of_dist_team`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Staff Name </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Staff Name" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.designation`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Designation </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Designation" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />
                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.contact_no`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Contact </FormLabel>
                                                                <FormControl>
                                                                    <Input
                                                                        type={"number"}
                                                                        className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                        placeholder="Contact" {...field} />
                                                                </FormControl>
                                                                <FormMessage/>
                                                            </FormItem>
                                                        )}
                                                    />

                                                    <FormField
                                                        control={form.control}
                                                        {...form.register(`data.${index}.nature_of_job`)}
                                                        render={({field}) => (
                                                            <FormItem className={'mb-5.5'}>
                                                                <FormLabel>Nature Of Job</FormLabel>
                                                                <FormControl>
                                                                    <Input type={"text"}
                                                                           className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                           placeholder="Nature Of Job" {...field} />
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
                                            {isHandleCreateStaffPending ? <DefaultLoader/> : "Save & Next"}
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

export default StaffDetailsForm;
