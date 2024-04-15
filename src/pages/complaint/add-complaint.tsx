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
import {useNavigate} from "react-router-dom";
import {ROUTE_PATHS} from "@/lib/constants/route-paths.ts";
import CategoryService from "@/services/category.service.tsx";
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
import {Textarea} from "@/components/ui/textarea.tsx";

const complainFormSchema=z.object({
    comments:z.string(),
    category:z.string(),
    file:z.any(),
    subcategory:z.string()
})
const AddComplaint = () => {
    const form = useForm<z.infer<typeof complainFormSchema>>({
        resolver: zodResolver(complainFormSchema),
    })
    const {useFetchAllCategories}=CategoryService()
    const {data:categoryData}=useFetchAllCategories()
    function onSubmit(data: z.infer<typeof complainFormSchema>) {
        console.log(data);
    }
    const navigate=useNavigate();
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
                                                name="category"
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
                                            />
                                            {form.watch("category")&&<FormField
                                                control={form.control}
                                                name="subcategory"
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
                                            {form.watch("category")==="other"&&<FormField
                                                control={form.control}
                                                name="subcategory"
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
                                            />}
                                            <FormField
                                                control={form.control}
                                                name="comments"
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
                                                name="file"
                                                render={({field}) => (
                                                    <FormItem className={'mb-5.5'}>
                                                        <FormLabel>Attachment</FormLabel>
                                                        <FormControl>
                                                            <Input
                                                                type={"file"}
                                                                className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                                placeholder="Attachement" {...field} />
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
                                                Add Complain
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