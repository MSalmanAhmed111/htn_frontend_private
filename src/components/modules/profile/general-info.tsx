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
import {generalProfileFormSchema, profileDataApiResponse} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useProfileStore} from "@/store/profile.store.ts";
import {useEffect} from "react";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import tokenService from "@/services/token.service.ts";



const GeneralInfoForm = ({profile}:{profile:profileDataApiResponse|undefined}) => {
    const {userRole}=useUserStore();
    const user=tokenService.getUser();
    const form = useForm<z.infer<typeof generalProfileFormSchema>>({
        resolver: zodResolver(generalProfileFormSchema),
        defaultValues:{
          name_id_dist: profile?.data[0].DIST_NAME,
            area:profile?.data[0].AREA||"",
            address:profile?.data[0].ADDRESS||"",
            fax:profile?.data[0].FAX_NO||"",
            comp_code:profile?.data[0].COMP_CODE,
            propriter: profile?.data[0].NAME_OF_PROPRITER||"",
            mobile:profile?.data[0].MOBILE||"",
            telephone:profile?.data[0].TEL_OFFICE||"",
            office_email:profile?.data[0].OFF_EMAIL||"",
            tel_res: profile?.data[0].TEL_RES||"",
            work_holiday:profile?.data[0].WEEKLY_HOLIDAY||"",
            id:profile?.data[0].PROFILE_ID||"-1",
            userID:profile?.data[0].DIST||user?.data.userID
        }
    })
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

    return (
        <div className="w-full mx-auto">
            <div className="max-w-[800px] m-auto gap-8">
                <div className="col-span-5 xl:col-span-3">
                    <div
                        className="rounded-sm  border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                        <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                            <h3 className="font-medium text-black dark:text-white">
                                General Information
                            </h3>
                        </div>
                        <div className="p-7 ">
                            <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmit)}>
                                    <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                        <FormField
                                            control={form.control}
                                            name="name_id_dist"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Distributor Name </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole===USER_ROLES.ADMIN}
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
                                                    <FormLabel>Area </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole===USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Area" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="address"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Address </FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            disabled={userRole===USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Address" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />

                                        <FormField
                                            control={form.control}
                                            name="propriter"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Name Of Proprietor</FormLabel>
                                                    <FormControl>
                                                        <Input  type={"text"}
                                                                disabled={userRole===USER_ROLES.ADMIN}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                                placeholder="11111111" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="telephone"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Office Telephone #</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole===USER_ROLES.ADMIN}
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
                                                               disabled={userRole===USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="0214023671" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="mobile"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Mobile No: #</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole===USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="03122061060" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <FormField
                                            control={form.control}
                                            name="tel_res"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Residence Telephone No: #</FormLabel>
                                                    <FormControl>
                                                        <Input type={"number"}
                                                               disabled={userRole===USER_ROLES.ADMIN}
                                                               className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black dark:bg-meta-4 dark:text-white'}
                                                               placeholder="03122061060" {...field} />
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
                                                            disabled={userRole===USER_ROLES.ADMIN}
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
                                                            disabled={userRole===USER_ROLES.ADMIN}
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Work Holiday" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="flex justify-end gap-4.5">
                                        {userRole===USER_ROLES.DISTRIBUTOR&&<button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isHandleCreateProfilePending ? <DefaultLoader/> : "Save & Next"}
                                        </button>}

                                        {userRole===USER_ROLES.ADMIN&&<button
                                            onClick={()=>setStep(step+1)}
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
