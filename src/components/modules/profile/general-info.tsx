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

export const generalProfileFormSchema = z.object({
    name_id_dist:z.string({
        required_error: "Distributor Name Is Required",
    }),
    area:z.string({
        required_error: "Area Is Required",
    }),
    address:z.string({
        required_error: "Address Is Required",
    }),
    propriter:z.string({
        required_error: "Propriter Name Is Required",
    }),
    telephone:z.number({
        required_error: "Office Telephone Is Required",
    }),
    fax:z.number({
        required_error: "Fax Number Is Required",
    }),
    mobile:z.number({
        required_error: "Mobile Number Is Required",
    }),
    tel_res:z.number({
        required_error: "Telephone Number Is Required",
    }),
    office_email:z.string({
        required_error: "Email Is Required",
    }).email({message:"Must Be A Valid Email"}),
    work_holiday:z.string({
        required_error: "Weekly Holiday Is Required",
    }),
})


const GeneralInfoForm = () => {
    const form = useForm<z.infer<typeof generalProfileFormSchema>>({
        resolver: zodResolver(generalProfileFormSchema),
    })


    function onSubmit(data: z.infer<typeof generalProfileFormSchema>) {
       console.log(data)
    }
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
                                                            className={'w-full rounded border border-stroke bg-gray px-4.5 py-3 text-black   dark:bg-meta-4 dark:text-white'}
                                                            placeholder="Work Holiday" {...field} />
                                                    </FormControl>
                                                    <FormMessage/>
                                                </FormItem>
                                            )}
                                        />
                                    </div>

                                    <div className="flex justify-end gap-4.5">
                                        <button
                                            className="flex justify-center rounded bg-primary px-6 py-2 font-medium text-gray hover:bg-opacity-90"
                                            type="submit"
                                        >
                                            Save & Next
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

export default GeneralInfoForm;
