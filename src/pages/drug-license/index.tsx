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
import BaseDropzone from "@/components/ui/base-dropzone.tsx";
import {drugLicenseFormSchema} from "@/lib/schema/profile.ts";
import ProfileService from "@/services/profile.service.tsx";
import React, {useEffect} from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import tokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useSearchParams} from "react-router-dom";
import UploadsService from "@/services/uploads.service.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {DRUG_LICENSE_NATURE, FORM_NO, MEDIA_BASEURL} from "@/lib/constants";
import {Button} from "@/components/ui/button.tsx";
import InputMask from "react-input-mask";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";

export const imageUploadSchema = z.object({
    IMAGE: z
        .any()

});

const AddDrugLicenseForm = () => {
    const {useHandleUploadDoc}=UploadsService();
    const {useHandleAddDrugLicense,useFetchDrugLicenseDetails}=ProfileService();
    const {mutate:handleUploadDoc,isPending:isUploadDocPending}=useHandleUploadDoc();
    const [searchParams]=useSearchParams();
    const ID=searchParams.get("ID");
    const {data:licenseData,isLoading:isLicenseDataPending}=useFetchDrugLicenseDetails(ID)
    const form = useForm<z.infer<typeof drugLicenseFormSchema>>({
        resolver: zodResolver(drugLicenseFormSchema),
        defaultValues:{
            comp_code: tokenService.getCompany()?.COMP_CODE,
            userID:tokenService.getUser()?.data.userID,
            data:{
                PROPRIETORS:[{PROPRIETOR_NAME:"",PROPRIETORS_FATHER_NAME:"",CNIC:""}]
            }
        }
    })
    const bulkUploadForm = useForm<z.infer<typeof imageUploadSchema>>({
        resolver: zodResolver(imageUploadSchema),
    })
    useEffect(() => {
        if(licenseData&&licenseData.data&&licenseData.data[0]){
            const license=licenseData?.data[0];
            form.setValue("data.FORM_NO",license.FORM_NO||"")
            form.setValue("data.NATURE_OF_LICENSE",license.NATURE_OF_LICENSE||'')
            form.setValue("data.DRUG_LICENSE_NO",license.DRUG_LICENSE_NO||"")
            form.setValue("data.FROMS",license?.FROMS?.substring(0,10)||"")
            form.setValue("data.TOS",license?.TOS?.substring(0,10)||"")
            form.setValue("data.DIST_ADDRESS",license.DIST_ADDRESS||"")
            form.setValue("data.PROPRIETORS",license?.PROPRIETORS??[{PROPRIETOR_NAME:"",PROPRIETORS_FATHER_NAME:"",CNIC:""}])
        }
    }, [licenseData]);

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
    const {control}=form;
    const { fields, append } = useFieldArray({
        control,
        name: "data.PROPRIETORS",
    });
    const proprietors=form.watch("data.PROPRIETORS");
    useEffect(() => {
        // proprietors?.forEach((el,index)=>{
        //     if(el?.CNIC?.includes("-")){
        //         form.setError(`data.PROPRIETORS.${index}.CNIC`,{
        //             type:"manual",
        //             message:"Invalid CNIC Format"
        //         })
        //     }
        // })
    }, [proprietors]);
    if(isLicenseDataPending){
        return(
            <DashboardLayout>
                <LoadingPage/>
            </DashboardLayout>
        )
    }
    return (
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="grid grid-cols-5 gap-8">
                    <div className="col-span-5 xl:col-span-4">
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
                                        <div className={"w-full flex flex-col md:grid  md:grid-cols-3   gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                {...form.register(`data.FORM_NO`)}
                                                render={({ field }) => (
                                                    <FormItem className={"mb-2"}>
                                                        <FormLabel>Form No #</FormLabel>
                                                        <Select disabled={!!ID} value={field.value} onValueChange={field.onChange}>
                                                            <FormControl>
                                                                <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                    <SelectValue placeholder="Form #" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {FORM_NO.map((el,index)=>{
                                                                    return(
                                                                        <SelectItem key={index} value={el.value}>{el.title}</SelectItem>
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
                                                {...form.register(`data.NATURE_OF_LICENSE`)}
                                                render={({ field }) => (
                                                    <FormItem className={"mb-2"}>
                                                        <FormLabel>Nature Of License</FormLabel>
                                                        <Select  disabled={!!ID}  onValueChange={field.onChange} value={field.value}>
                                                            <FormControl>
                                                                <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                    <SelectValue placeholder="Nature Of License" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {DRUG_LICENSE_NATURE.map((el,index)=>{
                                                                    return(
                                                                        <SelectItem key={index} value={el.value}>{el.title}</SelectItem>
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
                                                name="data.DRUG_LICENSE_NO"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Drug License No # </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                disabled={!!ID}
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
                                                                disabled={!!ID}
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
                                                                disabled={!!ID}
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
                                                name="data.DIST_ADDRESS"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Distributor Address </FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                disabled={!!ID}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Distributor Address" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <div className={"col-span-3 flex items-center justify-between mb-2 text-zinc-900 dark:text-white font-semibold text-lg"}>
                                                <h2>Proprietor Details</h2>
                                                <Button disabled={!!ID} onClick={()=>{
                                                    append({PROPRIETOR_NAME:"",PROPRIETORS_FATHER_NAME:"",CNIC:""});
                                                }} type={"button"} className={"text-white"}>Add</Button>
                                            </div>
                                            {fields.map((_,index)=>{
                                                return(
                                                    <React.Fragment key={index}>
                                                        <FormField
                                                            control={form.control}
                                                            name={`data.PROPRIETORS.${index}.PROPRIETOR_NAME`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>Proprietor Name </FormLabel>
                                                                    <FormControl>
                                                                        <Input
                                                                            disabled={!!ID}
                                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                            placeholder="Proprietor Name" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`data.PROPRIETORS.${index}.PROPRIETORS_FATHER_NAME`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>Proprietor Father Name </FormLabel>
                                                                    <FormControl>
                                                                        <Input
                                                                            disabled={!!ID}
                                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                            placeholder="Proprietor Father Name" {...field} />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                        <FormField
                                                            control={form.control}
                                                            name={`data.PROPRIETORS.${index}.CNIC`}
                                                            render={({field}) => (
                                                                <FormItem className={'mb-5.5'}>
                                                                    <FormLabel>CNIC Of
                                                                        Proprietor {index + 1}</FormLabel>
                                                                    <FormControl>
                                                                        <InputMask  disabled={!!ID}  mask={"99999-9999-9999"}
                                                                                   className={'w-full rounded border border-stroke bg-gray px-4.5 py-2.5 !text-sm ring-offset-background text-black dark:bg-meta-4 dark:text-white'}
                                                                                   placeholder="42201-52995-141" {...field}
                                                                                   maskPlaceholder={null}
                                                                        />
                                                                    </FormControl>
                                                                    <FormMessage/>
                                                                </FormItem>
                                                            )}
                                                        />
                                                    </React.Fragment>
                                                )
                                            })}
                                        </div>

                                        {!ID&&<div className="flex justify-between gap-4.5">
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                {isHandleAddLicensePending ? <DefaultLoader/> : "Save Drug License"}
                                            </button>
                                        </div>}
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
                                    {licenseData?.data[0]?.IMAGE?"Drug License":"Upload Drug License"}
                                </h3>
                            </div>
                            {licenseData?.data[0]?.IMAGE&&<div>
                                <img src={`${MEDIA_BASEURL}/${licenseData?.data[0]?.IMAGE}`} alt={"license"}/>
                            </div>}
                            {!licenseData?.data[0]?.IMAGE&&<div className="p-7">
                                <form onSubmit={bulkUploadForm.handleSubmit(onUploadSubmit)}>
                                    <BaseDropzone  control={bulkUploadForm.control} name={"IMAGE"} multiple={true}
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
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>

    );
};

export default AddDrugLicenseForm;