// import {
//     Dialog,
//     DialogContent,
//     DialogFooter,
//     DialogHeader,
//     DialogTitle,
//     DialogTrigger,
// } from "@/components/ui/dialog";
// import {
//     Form,
//     FormControl,
//     FormField,
//     FormItem,
//     FormLabel,
//     FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import {Button} from "@/components/ui/button.tsx";
// import { z } from "zod"
// import {useForm} from "react-hook-form";
// import {zodResolver} from "@hookform/resolvers/zod";
// import ProposedOrderService from "@/services/proposed-orders.service.tsx";
// import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from "@/components/ui/select.tsx";
// import UploadsService from "@/services/uploads.service.tsx";
// import {useEffect, useState} from "react";
// import TokenService from "@/services/token.service.ts";
// import {Label} from "@/components/ui/label.tsx";
// import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
// import {makeid} from "@/lib/constants";
// import {proposedOrderType} from "@/lib/schema/proposed-order.ts";
//
// export const paymentFormSchema = z.object({
//     DOC_NO:z.string().default("23-11-1"),
//     DIST:z.string(),
//     PAYMENT_MODE:z.string(),
//     AMOUNT:z.string(),
//     BANK_NAME:z.string().default("Al Habib"),
//     DEPOSIT_SLIP:z.string(),
//     DOC_TYPE:z.string().default("PORDER"),
//     BANK_ID:z.string().default("1"),
//     ID:z.string().default(makeid(20))
// })
//
// const CreatePaymentForm=({data}:{data:proposedOrderType})=>{
//     const [media,setMedia]=useState<File|null>(null);
//     const company=TokenService.getCompany();
//     const user=TokenService.getUser();
//     const form = useForm<z.infer<typeof paymentFormSchema>>({
//         resolver: zodResolver(paymentFormSchema),
//         defaultValues:{
//             DIST:user?.data.userID
//         }
//     })
//
//     const {useFetchOrderPayments,useFetchGetBankDetails,useHandleInsertPayment,useHandleSaveProposedOrder}=ProposedOrderService();
//     const {useHandleUploadDoc}=UploadsService()
//     const {data:paymentData}=useFetchOrderPayments();
//     const {data:bankData}=useFetchGetBankDetails();
//     const {mutate:handleInsertPayment,isPending:isInsertPaymentPending,data:insertPaymentResponse}=useHandleInsertPayment();
//     const {mutate:uploadDoc}=useHandleUploadDoc();
//     const {mutate:handleSaveOrder,isPending:isHandleSaveOrderPending}=useHandleSaveProposedOrder();
//     function onSubmit(values: z.infer<typeof paymentFormSchema>) {
//        handleInsertPayment(values);
//        console.log(values);
//        console.log(data);
//     }
//
//     useEffect(() => {
//         if(insertPaymentResponse){
//             const formData=new FormData();
//             if(media){
//                 formData.append("DOC_TYPE","PORDER PAYMENT IMAGE");
//                 formData.append("IMAGE",media as File);
//                 formData.append("USER_ID",user?.data.userID||"");
//                 formData.append("COMP_CODE",company?.COMP_CODE||"");
//                 formData.append("ID",makeid(20));
//             }
//             uploadDoc(formData);
//         }
//     }, [insertPaymentResponse]);
// return(
//     <Dialog>
//         <DialogTrigger asChild>
//             <Button type={"button"} className={"bg-primary text-white"} variant="outline">Add Payment</Button>
//         </DialogTrigger>
//         <DialogContent className="sm:max-w-[425px]">
//             <DialogHeader>
//                 <DialogTitle>Add Payment</DialogTitle>
//             </DialogHeader>
//             <Form {...form}>
//                 <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-2">
//                     <FormField
//                         control={form.control}
//                         name="PAYMENT_MODE"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Payment Mode</FormLabel>
//                                 <Select onValueChange={field.onChange} defaultValue={field.value}>
//                                     <FormControl>
//                                         <SelectTrigger>
//                                             <SelectValue placeholder="Select Payment Mode" />
//                                         </SelectTrigger>
//                                     </FormControl>
//                                     <SelectContent>
//                                         {paymentData?.data?.map((el,index)=>{
//                                             return(
//                                                 <SelectItem key={index} value={el.PAY_ID}>{el.PAY_DESC}</SelectItem>
//                                             )
//                                         })}
//                                     </SelectContent>
//                                 </Select>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="DEPOSIT_SLIP"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Reference / Deposit Slip</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="Reference No" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="BANK_NAME"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Bank</FormLabel>
//                                 <Select onValueChange={field.onChange} defaultValue={field.value}>
//                                     <FormControl>
//                                         <SelectTrigger>
//                                             <SelectValue placeholder="Select Bank" />
//                                         </SelectTrigger>
//                                     </FormControl>
//                                     <SelectContent>
//                                         {/*{bankData?.data?.map((el,index)=>{*/}
//                                         {/*    return(*/}
//                                         {/*        <SelectItem key={index} value={el.PAY_ID}>{el.PAY_DESC}</SelectItem>*/}
//                                         {/*    )*/}
//                                         {/*})}*/}
//                                     </SelectContent>
//                                 </Select>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <FormField
//                         control={form.control}
//                         name="AMOUNT"
//                         render={({ field }) => (
//                             <FormItem>
//                                 <FormLabel>Amount</FormLabel>
//                                 <FormControl>
//                                     <Input placeholder="Amount" {...field} />
//                                 </FormControl>
//                                 <FormMessage />
//                             </FormItem>
//                         )}
//                     />
//                     <div>
//                         <Label>Picture</Label>
//                         <Input
//                             placeholder="Picture"
//                             type="file"
//                             accept="image/*, application/pdf"
//                             onChange={(event) =>
//                                 setMedia(event.target.files && event.target.files[0])
//                             }
//                         />
//                     </div>
//                     <DialogFooter>
//                         <Button type="submit" className={"text-white"}>{isInsertPaymentPending?<DefaultLoader/>:"Save changes"}</Button>
//                     </DialogFooter>
//                 </form>
//             </Form>
//         </DialogContent>
//     </Dialog>
// )
// }
// export default CreatePaymentForm;