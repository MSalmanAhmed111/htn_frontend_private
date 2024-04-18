"use client";
import {
    businessTurnover,
    fetchAllBusinessTurnoverApiResponse,
} from "@/lib/schema/profile.ts";
import {useState} from "react";
import useTurnoverColumns from "@/components/modules/profile/turnover/turnover-columns.tsx";
import {BusinessTurnoverDataTable} from "@/components/modules/profile/turnover/business-turnover-data-table.tsx";
const BusinessTurnoverForm = ({turnover}:{turnover:fetchAllBusinessTurnoverApiResponse|undefined}) => {
    const [turnoverState,setTurnoverState]=useState<businessTurnover[]|undefined>(turnover?.data.map((el)=>{
        return {
            ...el,
            "2021":el.sales[0]?.sale??0,
            "2022":el.sales[1]?.sale??0,
            "2023":el.sales[2]?.sale??0,
            "2024":el.sales[3]?.sale??0,
            "2025":el.sales[4]?.sale??0,
            "2026":el.sales[5]?.sale??0,
        }
    }))
    const TURNOVER_COLS=useTurnoverColumns(turnoverState,setTurnoverState);
    return (
        <div className="w-full mx-auto">
            <div className={"m-auto"}>
                <BusinessTurnoverDataTable columns={TURNOVER_COLS} data={turnoverState||[]} setData={setTurnoverState}/>
            </div>
        </div>
    );
};

export default BusinessTurnoverForm;

