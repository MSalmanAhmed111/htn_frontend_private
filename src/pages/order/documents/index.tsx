
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DocumentService from "@/services/document.service.tsx";
import {DocumentsDataTable} from "@/components/modules/order/download-documents/documents-data-table.tsx";
import {DOCUMENT_COLS} from "@/components/modules/order/download-documents/documents-columns.tsx";
import tokenService from "@/services/token.service.ts";
import {useState} from "react";
import DistributorService from "@/services/distributor.service.tsx";
import {USER_ROLES} from "@/lib/enums";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import {useUserStore} from "@/store/user.store.ts";

const DocumentsPage=()=>{
    const {useFetchAllDocuments}=DocumentService();
    const {userRole}=useUserStore();
    const [open,setOpen]=useState(false);
    const [selectedDistributor,setSelectedDistributor]=useState("");
    const company=tokenService.getCompany();
    const user=tokenService.getUser();
    console.log(user)
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })
    const [docType,setDocType]=useState("INVOICE");
    const payload={
        COMP_CODE:company?.COMP_CODE,
        DISTCODE:userRole===USER_ROLES.DISTRIBUTOR?user?.data.code:selectedDistributor,
        DOC_TYPE:docType
    }
    const {data:documentData,isLoading:isDocumentDataLoading}=useFetchAllDocuments(payload)

    return(
        <DashboardLayout>
            {isDocumentDataLoading?<LoadingPage/>:<>
                {userRole===USER_ROLES.ADMIN&&distributorData&&distributorData.data&&<Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className=" justify-between"
                        >
                            {selectedDistributor
                                ? distributorData?.data.find((el) => el.CODE === selectedDistributor)?.NAME
                                : "Select Distributor..."}
                            <ChevronsUp className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-0">
                        <Command>
                            <CommandList>
                                <CommandInput placeholder="Search distributor..." />
                                <CommandEmpty>No Distributors found.</CommandEmpty>
                                <CommandGroup>
                                    {distributorData?.data.map((el) => (
                                        <CommandItem
                                            key={el.CODE}
                                            value={el.USER_ID}
                                            onSelect={(currentValue) => {
                                                const dist=distributorData?.data.find((el)=>el.USER_ID===currentValue)?.CODE
                                                setSelectedDistributor(currentValue === selectedDistributor ? "" : dist||"")
                                                setOpen(false)
                                            }}
                                        >
                                            <Check
                                                className={cn(
                                                    "mr-2 h-4 w-4",
                                                    selectedDistributor === el.CODE ? "opacity-100" : "opacity-0"
                                                )}
                                            />
                                            {el.NAME}
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandList>

                        </Command>
                    </PopoverContent>
                </Popover>}
                <DocumentsDataTable docType={docType} setDocType={setDocType} columns={DOCUMENT_COLS} data={documentData?.data||[]}/>
            </>}
        </DashboardLayout>
    )
}
export default DocumentsPage;
