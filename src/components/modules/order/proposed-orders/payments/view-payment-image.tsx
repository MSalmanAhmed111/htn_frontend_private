import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import React, {SetStateAction, useEffect, useState} from "react";
import TokenService from "@/services/token.service.ts";
import UploadsService from "@/services/uploads.service.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {MEDIA_BASEURL} from "@/lib/constants";
import {makeid} from "@/lib/helpers";

interface Props<T>{
    data:T;
    index:number;
    docType:string;
    paymentState:T[];
    setPaymentState:React.Dispatch<SetStateAction<T[]|undefined>>
}
const ViewPaymentImage=<T extends {IMAGE_NAME:string|null}>({data,paymentState,setPaymentState,index,docType}:Props<T>)=>{
    const [media,setMedia]=useState<File|null>(null);
    const company=TokenService.getCompany();
    const user=TokenService.getUser();
    const {useHandleUploadDoc}=UploadsService()
    const [paymentID,setPaymentID]=useState("");
    const {mutate:uploadDoc,isSuccess}=useHandleUploadDoc();
    useEffect(() => {
        if(isSuccess){
            const paymentUpdate=paymentState?.map((el,rowIndex)=>{
                if(index===rowIndex){
                    return {
                        ...el,
                        ID:paymentID
                    }
                }
                else return el;
            })
            setPaymentState(paymentUpdate);
        }
    }, [isSuccess]);

    return(
        <Dialog>
            <DialogTrigger className={"text-primary underline"}>Attachements</DialogTrigger>
            <DialogContent>
                {data.IMAGE_NAME? <div className={"flex justify-center w-full items-center"}>
                    <img  src={`${MEDIA_BASEURL}/${data.IMAGE_NAME}`}/>
                </div> : <div>
                    <Label>Picture</Label>
                    <Input
                        placeholder="Picture"
                        type="file"
                        accept="image/*, application/pdf"
                        onChange={(event) =>
                            setMedia(event.target.files && event.target.files[0])
                        }
                    />
                    <Button onClick={()=>{
                        const formData=new FormData();
                        const id=makeid(50)
                        if(media){
                            formData.append("DOC_TYPE",docType);
                            formData.append("IMAGE",media as File);
                            formData.append("USER_ID",user?.data.userID||"");
                            formData.append("COMP_CODE",company?.COMP_CODE||"");
                            formData.append("ID",id);
                        }
                        uploadDoc(formData);
                        setPaymentID(id);
                    }} className={"text-white mt-2"}>
                        Upload Image
                    </Button>
                </div>}
            </DialogContent>
        </Dialog>
    )
}
export default ViewPaymentImage;