import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import {useState} from "react";
import TokenService from "@/services/token.service.ts";
import UploadsService from "@/services/uploads.service.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {proposedOrderPaymentsType} from "@/lib/schema/proposed-order.ts";
import {MEDIA_BASEURL} from "@/lib/constants";
import {makeid} from "@/lib/helpers";
const ViewPaymentImage=({data}:{data:proposedOrderPaymentsType})=>{
    const [media,setMedia]=useState<File|null>(null);
    const company=TokenService.getCompany();
    const user=TokenService.getUser();
    const {useHandleUploadDoc}=UploadsService()
    const {mutate:uploadDoc}=useHandleUploadDoc();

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
                      if(media){
                          formData.append("DOC_TYPE","PORDER");
                          formData.append("IMAGE",media as File);
                          formData.append("USER_ID",user?.data.userID||"");
                          formData.append("COMP_CODE",company?.COMP_CODE||"");
                          formData.append("SEQ_ID",data.SEQ_ID);
                          formData.append("MON",data.MON);
                          formData.append("YEAR",data.YEAR);
                          formData.append("ID",makeid(50));
                      }
                      uploadDoc(formData);
                  }} className={"text-white mt-2"}>
                      Upload Image
                  </Button>
              </div>}
          </DialogContent>
      </Dialog>
    )
}
export default ViewPaymentImage;