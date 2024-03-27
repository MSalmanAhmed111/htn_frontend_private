import CompanyService from "@/services/company.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {
    Card,
    CardContent,
} from "@/components/ui/card"
import {useForm} from "react-hook-form";
import {z} from "zod";
import {zodResolver} from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form"
import Cookies from "js-cookie";
import {useNavigate} from "react-router-dom";
const COMPANY_ASSETS=["/hilton.png","/hinovex.png","/hinucon.png","/hinucon.png"]


const formSchema = z.object({
   companyCode:z.string()
})

const CompanySelectPage=()=>{
    const {useFetchAllCompanies}=CompanyService();
    const {data:companyData,isLoading:isCompanyDataLoading}=useFetchAllCompanies();
    console.log(companyData)
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            companyCode: "",
        },
    })
    const navigate=useNavigate();
    // 2. Define a submit handler.
    function onSubmit(values: z.infer<typeof formSchema>) {
        const selectedCompany=companyData?.data.find((el)=>el.COMP_CODE===values.companyCode)
        console.log(values);
        Cookies.set("company",JSON.stringify(selectedCompany));
        navigate("/dashboard");
    }
    return(
        <div className={"h-screen w-full flex flex-col justify-center items-center"}>
            {!isCompanyDataLoading&&<h2 className={" text-2xl lg:text-3xl font-semibold text-zinc-900 text-center"}>Please Select A Company To Continue</h2>}
            {isCompanyDataLoading?<LoadingPage/>:
                <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                <FormField
                control={form.control}
                name="companyCode"
                render={({ field }) => (
                <FormItem>
                    <FormControl>
                        <div className={"flex  mt-20 justify-center gap-4 items-center flex-wrap"}>
                            {companyData?.data.map((el, index) => {
                                return (
                                    <Card onClick={()=>{
                                        field.onChange(el.COMP_CODE)
                                    }} className={`w-[320px] ${el.COMP_CODE===field.value&&"border-2 ring-2 ring-red-700 border-red-700"}`}>
                                        <CardContent className={"p-4"}>
                                            <div className="flex flex-col justify-center items-center">
                                                <img width={100} height={100} src={COMPANY_ASSETS[index]}/>
                                                <p className="text-2xl mt-4 font-[700]  leading-none">
                                                    {el.COMP_DESC}
                                                </p>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )
                            })}
                        </div>
                    </FormControl>
                    <FormMessage/>
                </FormItem>
                )}
                />
                    <div className={"w-full flex justify-center items-center text-white"}>
                        <Button className={"w-1/4 mt-4 "}  type="submit" >Continue</Button>
                    </div>
                </form>
                </Form>}
        </div>
    )

}
export default CompanySelectPage;