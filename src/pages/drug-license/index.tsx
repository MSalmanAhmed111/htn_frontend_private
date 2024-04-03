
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
import BaseDropzone from "@/components/ui/base-dropzone.tsx";
import {drugLicenseFormSchema} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import tokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useNavigate, useSearchParams} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import UploadsService from "@/services/uploads.service.tsx";

export const imageUploadSchema = z.object({
    IMAGE: z
        .any()

});

const AddDrugLicenseForm = () => {
    const {useHandleUploadDoc}=UploadsService();
    const {mutate:handleUploadDoc,isPending:isUploadDocPending}=useHandleUploadDoc();
    const [searchParams]=useSearchParams();
    const ID=searchParams.get("ID");
    const form = useForm<z.infer<typeof drugLicenseFormSchema>>({
        resolver: zodResolver(drugLicenseFormSchema),
        defaultValues:{
            comp_code: tokenService.getCompany()?.COMP_CODE,
            userID:tokenService.getUser()?.data.userID
        }
    })
    const bulkUploadForm = useForm<z.infer<typeof imageUploadSchema>>({
        resolver: zodResolver(imageUploadSchema),
    })
    const {useHandleAddDrugLicense}=ProfileService();
    const {mutate:handleSaveLicense,isPending:isHandleAddLicensePending}=useHandleAddDrugLicense();

    function onSubmit(data: z.infer<typeof drugLicenseFormSchema>) {
        handleSaveLicense(data);
    }
    function onUploadSubmit(data: z.infer<typeof imageUploadSchema>) {
        const formData=new FormData();
        formData.append("COMP_CODE","002");
        formData.append("USER_ID",tokenService.getUser()?.data.userID||"")
        formData.append("ID",ID||"");
        formData.append("IMAGE",data.IMAGE[0])
        formData.append("DOC_TYPE","DRUG LICENSE")
        handleUploadDoc(formData);
    }
    const navigate=useNavigate();
    return (
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="grid grid-cols-5 gap-8">
                    <div className="col-span-5 xl:col-span-3">
                        <div
                            className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Add Drug License
                                </h3>
                            </div>
                            <div className="p-7">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className={"w-full grid grid-cols-1 md:grid-cols-2 gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="data.FORM_NO"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Form No # </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Form No #" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.NATURE_OF_LICENSE"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Nature Of License </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Nature Of License" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.DRUG_LICENSE_NO"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Drug License No # </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Drug License No #" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.FROMS"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Drug License No # Validity From </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder=">Drug License No # Validity From " {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.TOS"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Drug License No # Validity To </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder=">Drug License No # Validity To " {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.CONFIRMATION_DATE"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Confirmation Date</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"date"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Confirmation Date" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.PROPRIETOR_NAME"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Proprietor Name </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Proprietor Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.PROPRIETORS_FATHER_NAME"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Proprietor Father Name </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Proprietor Father Name" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.CNIC"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>CNIC </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"number"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="CNIC" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="data.DIST_ADDRESS"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Distributor Address </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Distributor Address" {...field} />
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
                                                {isHandleAddLicensePending ? <DefaultLoader/> : "Save Drug License"}
                                            </button>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-5 xl:col-span-2">
                        <div
                            className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                   Upload Drug License
                                </h3>
                            </div>
                            <div className="p-7">
                                <form onSubmit={bulkUploadForm.handleSubmit(onUploadSubmit)}>
                                    <BaseDropzone control={bulkUploadForm.control} name={"IMAGE"} multiple={true}
                                                  maxFiles={1}/>

                                    {ID&&<div className="flex justify-end gap-4.5">
                                        <button
                                            onClick={() => bulkUploadForm.reset()}
                                            className="flex justify-center rounded border border-stroke px-6 py-2 font-medium text-black hover:shadow-1 dark:border-strokedark dark:text-white"
                                            type="button"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            {isUploadDocPending?<DefaultLoader/>:"Save"}
                                        </button>
                                    </div>}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>

    );
};

export default AddDrugLicenseForm;