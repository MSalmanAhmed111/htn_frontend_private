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
import {Input} from "@/components/ui/input";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import UploadsService from "@/services/uploads.service.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";

export const docUploadSchema = z.object({
    IMAGE: z
        .any(),
        title:z.string(),
        description:z.string(),
        doc_type:z.string()

});
import { FilePond } from 'react-filepond'

const GeneralDocUpload = () => {
    const {useHandleUploadGeneralDoc}=UploadsService();
    const {mutate:handleUploadDoc,isPending:isUploadDocPending}=useHandleUploadGeneralDoc();
    function onSubmit(data: z.infer<typeof docUploadSchema>) {
        const formData=new FormData();
        data.IMAGE.map((el:File,index:number)=>{
            formData.append(`data[${index}][image]`,el)
            formData.append(`data[${index}][title]`,data.title)
            formData.append(`data[${index}][description]`,data.description)
            formData.append(`data[${index}][doc_type]`,data.doc_type)

        })
        formData.append("title",data.title);
        formData.append("description",data.description)
        formData.append("doc_type",data.doc_type)
        handleUploadDoc(formData);
    }
    const form=useForm<z.infer<typeof docUploadSchema>>()
    return (
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="grid grid-cols-5 gap-8">
                    <div className="col-span-5 xl:col-span-4">
                        <div
                            className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Upload General Documents
                                </h3>
                            </div>
                            <div className="p-7">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className={"w-full flex flex-col   gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="title"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Document Title</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Title" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="doc_type"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Document Type</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Document Type" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="description"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Document Description</FormLabel>
                                                        <FormControl>
                                                            <Textarea
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Description" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                        </div>
                                        <FormField
                                            control={form.control}
                                            name="IMAGE"
                                            render={({field}) => (
                                                <FormItem className={'mb-5.5'}>
                                                    <FormLabel>Files</FormLabel>
                                                    <FormControl>
                                                        <FilePond
                                                            files={field.value}
                                                            onupdatefiles={fileItems => {
                                                                field.onChange(fileItems.map(fileItem => fileItem.file))
                                                            }}
                                                            allowMultiple={true}
                                                            maxFiles={100}
                                                            name="IMAGE"
                                                            labelIdle='Drag & Drop your files or <span class="filepond--label-action">Browse</span>'
                                                        />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                        <div className="flex justify-between gap-4.5">
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                {isUploadDocPending ? <DefaultLoader/> : "Upload Docs"}
                                            </button>
                                        </div>
                                    </form>
                                </Form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </DashboardLayout>

    );
};

export default GeneralDocUpload;