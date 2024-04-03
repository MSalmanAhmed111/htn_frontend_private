import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"
import ProposedOrdersService from "@/services/proposed-orders.service.tsx";
import {useState} from "react";
import TokenService from "@/services/token.service.ts";
import UploadsService from "@/services/uploads.service.tsx";
import {Label} from "@/components/ui/label.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
const ViewPaymentImage=({id}:{id:string})=>{
    const {useFetchProposedOrderPaymentImage}=ProposedOrdersService();
    const {data:orderImage,mutate:handleOrderImage}=useFetchProposedOrderPaymentImage()
    console.log(orderImage)
    const [media,setMedia]=useState<File|null>(null);
    const company=TokenService.getCompany();
    const user=TokenService.getUser();
    const {useHandleUploadDoc}=UploadsService()
    const {mutate:uploadDoc}=useHandleUploadDoc();

    return(
      <Dialog onOpenChange={()=>{
          handleOrderImage({
              ROWID:id
          })
      }}>
          <DialogTrigger className={"text-primary underline"}>Attachements</DialogTrigger>
          <DialogContent>
              {orderImage?<img src={`http://localhost:5002/uploads/${orderImage.data[0].IMAGE_NAME}`}/>:<div>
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
                          formData.append("DOC_TYPE","PORDER PAYMENT IMAGE");
                          formData.append("IMAGE",media as File);
                          formData.append("USER_ID",user?.data.userID||"");
                          formData.append("COMP_CODE",company?.COMP_CODE||"");
                          formData.append("ID",id);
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