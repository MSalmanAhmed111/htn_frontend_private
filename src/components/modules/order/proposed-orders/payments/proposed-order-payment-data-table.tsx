"use client"

import {
    ColumnDef,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    useReactTable, SortingState, getSortedRowModel,
} from "@tanstack/react-table"

import {
    Table,
    TableBody,
    TableCell, TableFooter,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table.tsx"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import React, {useState, useEffect, useRef, useCallback, SetStateAction, useMemo} from "react";
import {DataTableViewOptions} from "@/components/common/data-table/data-table-column-toggle.tsx";
import {
    proposedOrderPaymentsType,
    proposedOrderType
} from "@/lib/schema/proposed-order.ts";
import {Button} from "@/components/ui/button.tsx";
import ProposedOrderService from "@/services/orders/proposed-orders.service.tsx";
import TokenService from "@/services/token.service.ts";
import DefaultLoader from "@/components/common/loaders/default-loader.tsx";
import {useUserStore} from "@/store/user.store.ts";
import {USER_ROLES} from "@/lib/enums";
import {exportToExcel} from "@/lib/helpers/export-to-xls.ts";

interface DataTableProps<TData, TValue> {
    columns: ColumnDef<TData, TValue>[]
    data: TData[]
    setData:React.Dispatch<SetStateAction<proposedOrderPaymentsType[]|undefined>>;
    master:proposedOrderType;
    netAmount:number;
}


function useSkipper() {
    const shouldSkipRef = useRef(true)
    const shouldSkip = shouldSkipRef.current

    // Wrap a function with this to skip a pagination reset temporarily
    const skip = useCallback(() => {
        shouldSkipRef.current = false
    }, [])

    useEffect(() => {
        shouldSkipRef.current = true
    })
    return [shouldSkip, skip] as const
}
function calculateTotalPayments(data: proposedOrderPaymentsType[]|undefined) {
    let paidAmount=0;

    data?.forEach((item) => {
        paidAmount += Number(item.PAY_AMT)
    });

    return {
        paidAmount
    };
}
export function ProposedOrderPaymentsDataTable<TData, TValue>({
                                                                 columns,
    master,
                                                                 data,
    netAmount,
                                                                 setData
                                                             }: DataTableProps<TData, TValue>) {

    // const [orderData,setOrderData]=useState(data);
    const [autoResetPageIndex, skipAutoResetPageIndex] = useSkipper()
    const [globalFilter,setGlobalFilter]=useState("")
    const [sorting, setSorting] = useState<SortingState>([])
    const table = useReactTable({
        data,
        onGlobalFilterChange: setGlobalFilter,
        getFilteredRowModel: getFilteredRowModel(),
        columns,
        getCoreRowModel: getCoreRowModel(),
        // getPaginationRowModel: getPaginationRowModel(),
        onSortingChange: setSorting,
        getSortedRowModel: getSortedRowModel(),
        defaultColumn:{
            size:5,
            minSize:5,
            maxSize:40
        },
        state:{
            globalFilter,
            sorting,
        },
        autoResetPageIndex,
        meta: {
            updateData: (rowIndex, columnId, value) => {
                // Skip page index reset until after next rerender
                skipAutoResetPageIndex()
                setData(old =>
                    old?.map((row, index) => {
                        if (index === rowIndex) {
                            return {
                                ...old[rowIndex]!,
                                [columnId]: value,
                            }
                        }
                        return row
                    })
                )
            },
        },
        debugTable: true,
    })

    const {useHandleSaveProposedOrder}=ProposedOrderService();
    const {mutate:handleSaveOrder,isPending:isHandleSaveOrderPending}=useHandleSaveProposedOrder();
    const appendRow=()=>{
        setData([...data as proposedOrderPaymentsType[],{PAY_ID:"",PAY_AMT:"0",PAY_NO:"",BANK_NAME:"",SEQ_ID:master.SEQ_ID,YEAR:master.YEAR,MON:master.MON,COMP_CODE:master.COMP_CODE,DIST:master.DIST,IMAGE_NAME:""}])
    }
    const {paidAmount} = useMemo(() => calculateTotalPayments(data as proposedOrderPaymentsType[]), [data]);
    const [openErrorDialog,setOpenErrorDialog]=useState(false);
    const {userRole}=useUserStore();
    return (
        <div>
            <div className={"mb-2"}>
                <DataTableViewOptions table={table}/>
            </div>
           <div className={"flex gap-2"}>
               {userRole===USER_ROLES.DISTRIBUTOR&&<Button className={"text-white mb-2"} onClick={()=>appendRow()}>
                   Add
               </Button>}
               <Button className={"bg-primary text-white"} onClick={() => exportToExcel(data,`PAY-${master.DOCNO}`)}>Export as Excel</Button>
           </div>

            <div className="rounded-md">
                <Table className={"bg-white"}>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                                      key={headerGroup.id}>
                                {headerGroup.headers.map((header) => {
                                    return (
                                        <TableHead  className={"px-4 py-4 font-medium text-black dark:text-white pl-4 xl:pl-6"} key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.header,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows?.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell  className={" border-b border-[#eee] text-zinc-900 font-[500]  px-4 py-5 pl-4 dark:border-strokedark xl:pl-6"} key={cell.id}>
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={columns.length} className="h-24 text-center">
                                    No results.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                    <TableFooter>
                        {table.getFooterGroups().map((footerGroup) => (
                            <TableRow className={"sticky border-b border-[#eee] bg-gray-2 text-left dark:bg-meta-4"}
                                      key={footerGroup.id}>
                                {footerGroup.headers.map((header) => {
                                    return (
                                        <TableHead className={"px-4 py-4 font-medium text-black dark:text-white  pl-4 xl:pl-6"} key={header.id}>
                                            {header.isPlaceholder
                                                ? null
                                                : flexRender(
                                                    header.column.columnDef.footer,
                                                    header.getContext()
                                                )}
                                        </TableHead>
                                    )
                                })}
                            </TableRow>
                        ))}
                    </TableFooter>
                </Table>
            </div>
            {userRole===USER_ROLES.DISTRIBUTOR&&<Button onClick={()=>{
                if(Number(paidAmount)<Number(netAmount)) {
                    console.log(paidAmount,"pam")
                    console.log(netAmount,"net")
                    setOpenErrorDialog(true);
                }
                else{
                    handleSaveOrder({
                        comp_code:master.COMP_CODE,
                        user_id:TokenService.getUser()?.data.userID||"",
                        dist_code:TokenService.getUser()?.data.code||"",
                        userType:TokenService.getUser()?.data.userType||"",
                        status:0,
                        year:master.YEAR,
                        mon:master.MON,
                        seq_id:master.SEQ_ID,
                        payment:data as proposedOrderPaymentsType[]
                    })
                }

            }} className={"my-4 text-white"}>
                {isHandleSaveOrderPending?<DefaultLoader/>:"Save Changes"}
            </Button>}
            <Dialog open={openErrorDialog} onOpenChange={setOpenErrorDialog}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Error!</DialogTitle>
                        <DialogDescription>
                           The Payment Amount Is Less Then The Total Order Amount Please Complete Your Payment First Before Proceeding To Save
                        </DialogDescription>
                    </DialogHeader>
                </DialogContent>
            </Dialog>
        </div>
    )
}
