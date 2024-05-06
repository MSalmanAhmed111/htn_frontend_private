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
import {generalProfileFormSchema, profileDataApiResponse} from "@/lib/schema/profile.ts";
import InputMask from 'react-input-mask';

import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useProfileStore} from "@/store/profile.store.ts";
import {useEffect} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import tokenService from "@/services/token.service.ts";
import {Button} from "@/components/ui/button.tsx";


const GeneralInfoForm = ({profile}:{profile:profileDataApiResponse|undefined}) => {
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const company=tokenService.getCompany();
    const form = useForm<z.infer<typeof generalProfileFormSchema>>({
        resolver: zodResolver(generalProfileFormSchema),
        defaultValues:{
            name_id_dist: profile?.data[0].DIST_NAME,
            area:profile?.data[0].AREA||"",
            address:profile?.data[0].ADDRESS||"",
            fax:profile?.data[0].FAX_NO||"",
            comp_code:company?.COMP_CODE||"002",
            telephone:profile?.data[0].TEL_OFFICE||"",
            office_email:profile?.data[0].OFF_EMAIL||"",
            work_holiday:profile?.data[0].WEEKLY_HOLIDAY||"",
            id:profile?.data[0].PROFILE_ID||"-1",
            userID:profile?.data[0].DIST||user?.data.userID,
            proprietors:profile?.data[0]?.PROPRIETORS||[{NAME:"",MOBILE:"",CNIC:""}],
            ntn:profile?.data[0].NTN||"",
            ntn_active_from:profile?.data[0]?.NTN_ACTIVE_FROM?.substring(0,10)||"",
            ntn_valid_till:profile?.data[0]?.NTN_VALID_TILL?.substring(0,10)||"",
            strn:profile?.data[0].STRN||"",
            strn_active_from:profile?.data[0]?.STRN_ACTIVE_FROM?.substring(0,10)||"",
            strn_valid_till:profile?.data[0]?.STRN_VALID_TILL?.substring(0,10)||"",
        }
    })
    console.log(form.formState.errors)
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "proprietors",
        rules:{required:true}
    });
    const {useHandleCreateProfile}=ProfileService();
    const {mutate:handleCreateProfile,isPending:isHandleCreateProfilePending,isSuccess}=useHandleCreateProfile();
    function onSubmit(data: z.infer<typeof generalProfileFormSchema>) {
        handleCreateProfile(data);
    }
    const {step,setStep}=useProfileStore();
    useEffect(() => {
        if(isSuccess){
            setStep(step+1);
        }
    }, [isSuccess]);
    console.log(form.watch(`proprietors.0.CNIC`))
    return (
        <div className="w-full mx-auto">
            <div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-bold text-base text-primary dark:text-white">
                                General Information
                            </h3>
                        </div>
                        <div className="p-7 ">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
                                    <div className={"w-full flex flex-col md:grid md:grid-cols-2 gap-x-4"}>
                                        <FormField
                                            control={form.control}
                                            name="name_id_dist"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Distributor Name </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Distributor Name" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="area"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>City </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Area" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <div className={"col-span-2"}>
                                            <FormField
                                                control={form.control}
                                                name="address"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Address </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                disabled={userRole === USER_ROLES.ADMIN}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Address" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <FormField
                                            control={form.control}
                                            name="telephone"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Office Landline #</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="0214024343" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="fax"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Fax No #</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="0214023671" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="office_email"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Email </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Email" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="work_holiday"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Work Holiday </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole === USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Work Holiday" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <div className={"col-span-2 w-full"}>
                                            <div className={"flex justify-between"}>
                                                <h2 className={"font-semibold text-zinc-900"}>Proprietor Details</h2>
                                                <Button type={"button"} onClick={() =>{
                                                    append({NAME: "", MOBILE: "", CNIC: ""});

                                                }}
                                                        className={"text-white"}>Add</Button>
                                            </div>
                                            {fields.map((_, index) => {
                                                return (
                                                    <div key={index}
                                                         className={"flex flex-col md:grid md:grid-cols-3 gap-4"}>
                                                        <FormField
                                                            control={form.control}
                                                            name={`proprietors.${index}.NAME`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>Name Of
                                                                        Proprietor {index + 1}</FormLabel>
                                                                    <FormControl>
                                                                        <Input type={"text"}
                                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                               placeholder="Name Of Proprietor" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`proprietors.${index}.MOBILE`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>Mobile Of
                                                                        Proprietor {index + 1}</FormLabel>
                                                                    <FormControl>
                                                                        <Input type={"text"}
                                                                               disabled={userRole === USER_ROLES.ADMIN}
                                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                               placeholder="11111111" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`proprietors.${index}.CNIC`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>CNIC Of
                                                                        Proprietor {index + 1}</FormLabel>
                                                                    <FormControl>
                                                                        <InputMask mask={"99999-9999-9999"}
                                                                                   disabled={userRole === USER_ROLES.ADMIN}
                                                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-2.5 !text-sm ring-offset-background text-black dark:bg-meta-4 dark:text-white'}
                                                                                   placeholder="42201-52995-141" {...field}
                                                                                   maskPlaceholder={null}
                                                                        />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    </div>
                                                )
                                            })}
                                        </div>

                                        <div className={"col-span-2 w-full"}>
                                            <div className={"flex justify-between"}>
                                                <h2 className={"font-semibold text-zinc-900 mb-2"}>NTN Details</h2>
                                            </div>
                                            <div className={"flex flex-col md:grid md:grid-cols-3 gap-4"}>
                                                <FormField
                                                    control={form.control}
                                                    name={`ntn`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>NTN</FormLabel>
                                                            <FormControl>
                                                                <Input type={"number"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="NTN" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`ntn_active_from`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Active From</FormLabel>
                                                            <FormControl>
                                                                <Input type={"date"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="Active From" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`ntn_valid_till`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Valid Till</FormLabel>
                                                            <FormControl>
                                                                <Input type={"date"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="Valid Till" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </div>


                                        <div className={"col-span-2 w-full"}>
                                            <div className={"flex justify-between"}>
                                                <h2 className={"font-semibold text-zinc-900 mb-2"}>STRN Details</h2>
                                            </div>
                                            <div className={"flex flex-col md:grid md:grid-cols-3 gap-4"}>
                                                <FormField
                                                    control={form.control}
                                                    name={`strn`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>STRN</FormLabel>
                                                            <FormControl>
                                                                <Input type={"number"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="STRN" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`strn_active_from`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Active From</FormLabel>
                                                            <FormControl>
                                                                <Input type={"date"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="Active From" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                                <FormField
                                                    control={form.control}
                                                    name={`strn_valid_till`}
                                                    render={({field}) => (
                                                        <FormItem className={'mb-5.5'}>
                                                            <FormLabel>Valid Till</FormLabel>
                                                            <FormControl>
                                                                <Input type={"date"}
                                                                       disabled={userRole === USER_ROLES.ADMIN}
                                                                       className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                       placeholder="Valid Till" {...field} />
                                                            </FormControl>
                                                            <FormMessage/>
                                                        </FormItem>
                                                    )}
                                                />
                                            </div>
                                        </div>

                                    </div>

                                    <div className="flex justify-end gap-4.5">
                                        {userRole === USER_ROLES.DISTRIBUTOR && <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isHandleCreateProfilePending ? <DefaultLoader/> : "Save & Next"}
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

export default GeneralInfoForm;
