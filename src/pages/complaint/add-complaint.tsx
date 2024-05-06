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
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import CategoryService from "@/services/category.service.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";
import {useMemo} from "react";
import {complaintFormSchema} from "@/lib/schema/complaints.ts";
import ComplaintsService from "@/services/complaints.service.tsx";
import TokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";


const AddComplaint = () => {
    const form = useForm<z.infer<typeof complaintFormSchema>>({
        resolver: zodResolver(complaintFormSchema),
        defaultValues:{
            comp_code:TokenService.getCompany()?.COMP_CODE||""
        }
    })
    const {useFetchAllCategories}=CategoryService()
    const categoryType=form.watch("category_type")
    const {data:categoryData}=useFetchAllCategories(categoryType)
    const {useHandleCreateComplaint}=ComplaintsService();
    const {mutate:handleCreateComplaint,isPending:isHandleCreateComplaintPending}=useHandleCreateComplaint();

    function onSubmit(data: z.infer<typeof complaintFormSchema>) {
        const formData=new FormData();
        const keys=Object.keys(data);
        keys.forEach((el)=>{
            formData.append(el,data[el as keyof z.infer<typeof complaintFormSchema>])
        })
        handleCreateComplaint(formData);
    }
    const selectedCategory=form.watch("category_id");
    const selectedCategoryData=useMemo(()=>{
        return categoryData?.data.find((el)=>el.CATEGORY_ID===selectedCategory)
    },[selectedCategory])
    return (
        <DashboardLayout>
            <div className="w-full mx-auto">
                <div className="flex w-full justify-center items-center">
                    <div className="w-full max-w-[600px]">
                        <div
                            className="rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark">
                            <div className="border-b border-stroke px-7 py-4 dark:border-strokedark">
                                <h3 className="font-medium text-black dark:text-white">
                                    Add Complaints
                                </h3>
                            </div>
                            <div className="p-7">
                                <Form {...form}>
                                    <form onSubmit={form.handleSubmit(onSubmit)}>
                                        <div className={"w-full grid grid-cols-1 gap-x-4"}>
                                            <FormField
                                                control={form.control}
                                                name="subject"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Subject</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Subject" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="category_type"
                                                render={({ field }) => (
                                                    <FormItem className={"mb-5.5"}>
                                                        <FormLabel>Category Type</FormLabel>
                                                        <Select onValueChange={field.onChange}>
                                                            <FormControl>
                                                                <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                    <SelectValue placeholder="Select Category Type" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {["WAREHOUSE","DISTRIBUTION"].map((el,index)=>{
                                                                    return(
                                                                        <SelectItem key={index} value={el}>{el}</SelectItem>
                                                                    )
                                                                })}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />
                                            {categoryType&&<FormField
                                                control={form.control}
                                                name="category_id"
                                                render={({ field }) => (
                                                    <FormItem className={"mb-5.5"}>
                                                        <FormLabel>Category</FormLabel>
                                                        <Select onValueChange={field.onChange}>
                                                            <FormControl>
                                                                <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                    <SelectValue placeholder="Select Category" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {categoryData?.data?.map((el,index)=>{
                                                                    return(
                                                                        <SelectItem key={index} value={el.CATEGORY_ID}>{el.CATEGORY}</SelectItem>
                                                                    )
                                                                })}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />}
                                            {selectedCategoryData&&selectedCategoryData?.SUBCATEGORIES?.length>0&&<FormField
                                                control={form.control}
                                                name="subcategory_name"
                                                render={({ field }) => (
                                                    <FormItem className={"mb-5.5"}>
                                                        <FormLabel>Sub Category</FormLabel>
                                                        <Select onValueChange={field.onChange}>
                                                            <FormControl>
                                                                <SelectTrigger className={"w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white"}>
                                                                    <SelectValue placeholder="Select Sub Category" />
                                                                </SelectTrigger>
                                                            </FormControl>
                                                            <SelectContent>
                                                                {selectedCategoryData?.SUBCATEGORIES?.map((el,index)=>{
                                                                    return(
                                                                        <SelectItem key={index} value={el}>{el}</SelectItem>
                                                                    )
                                                                })}
                                                            </SelectContent>
                                                        </Select>
                                                        <FormMessage />
                                                    </FormItem>
                                                )}
                                            />}
                                            <FormField
                                                control={form.control}
                                                name="comment"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Comments </FormLabel>
                                                        <FormControl>
                                                            <Textarea
                                                                rows={10}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Comments" {...field} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                            <FormField
                                                control={form.control}
                                                name="image"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Attachment</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"file"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Attachement" onChange={(event)=>field.onChange(event.target.files && event.target.files[0])} />
                                                        </FormControl>
                                                        <FormMessage/>
                                                    </FormItem>
                                                )}
                                            />
                                        </div>

                                        <div className="flex justify-between gap-4.5">
                                            <button
                                                className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                                type="submit"
                                            >
                                                {isHandleCreateComplaintPending?<DefaultLoader/>:"Add Complain"}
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

export default AddComplaint;