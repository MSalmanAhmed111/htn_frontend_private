import "react-vertical-timeline-component/style.min.css";

import ActivityService from "@/services/activity.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import { useInView } from "react-intersection-observer";
import { RxActivityLog } from "react-icons/rx";

import {
    VerticalTimeline,
    VerticalTimelineElement,
} from "react-vertical-timeline-component";
import {USER_ROLES} from "@/lib/enums";
import {Popover, PopoverContent, PopoverTrigger} from "@/components/ui/popover.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Check, ChevronsUp} from "lucide-react";
import {Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList} from "@/components/ui/command.tsx";
import {cn} from "@/lib/utils.ts";
import {useState} from "react";
import DistributorService from "@/services/distributor.service.tsx";
import tokenService from "@/services/token.service.ts";
import {useUserStore} from "@/store/user.store.ts";
import {DatePickerWithRange} from "@/components/ui/date-range-picker.tsx";
import * as React from "react";
import {DateRange} from "react-day-picker";

const ActivityLogPage=()=>{
    const { ref, inView } = useInView({
        triggerOnce: false,
    });
    const {useFetchAllDistributors}=DistributorService();
    const {data:distributorData}=useFetchAllDistributors({
        COMP_CODE:tokenService.getCompany()?.COMP_CODE
    })
    const {userRole}=useUserStore();
    const [open,setOpen]=useState(false);
    const [date, setDate] = React.useState<DateRange | undefined>();
    const [selectedDistributor,setSelectedDistributor]=useState("");
    const {useFetchActivityLogs}=ActivityService()
    const {data:activityData,isLoading:isLogsLoading}=useFetchActivityLogs(selectedDistributor,date?.from?.toISOString(),date?.to?.toISOString());
    if(isLogsLoading){
        return <LoadingPage/>
    }
    return(
        <DashboardLayout>
            <h2 className={"text-2xl text-center font-bold text-zinc-900 dark:text-white mb-6"}>Activity</h2>
            <div className={"flex justify-center items-center gap-4 mb-4"}>
                {userRole===USER_ROLES.ADMIN&&distributorData&&distributorData.data&&<Popover open={open} onOpenChange={setOpen}>
                    <PopoverTrigger asChild>
                        <Button
                            variant="outline"
                            role="combobox"
                            aria-expanded={open}
                            className=" justify-between"
                        >
                            {selectedDistributor
                                ? distributorData?.data.find((el) => el.USER_ID === selectedDistributor)?.NAME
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
                                            key={el.USER_ID}
                                            value={el.USER_ID}
                                            onSelect={(currentValue) => {
                                                setSelectedDistributor(currentValue === selectedDistributor ? "" : currentValue)
                                                setOpen(false)
                                            }}
                                        >
                                            <Check
                                                className={cn(
                                                    "mr-2 h-4 w-4",
                                                    selectedDistributor === el.USER_ID ? "opacity-100" : "opacity-0"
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
                <DatePickerWithRange date={date} setDate={setDate}/>
            </div>
            {activityData&&activityData?.data.length > 0 ? (
                <section ref={ref}>
                    <VerticalTimeline lineColor="#e4e4e7">
                        {activityData?.data.map((el, index) => (
                            <VerticalTimelineElement
                                key={index}
                                visible={inView}
                                className="vertical-timeline-element--work"
                                contentStyle={{
                                    background: index % 2 !== 0 ? "white" : "#b91c1c",
                                    color: index % 2 !== 0 ? "black" : "#fff",
                                }}
                                contentArrowStyle={{
                                    borderRight: "7px solid  rgb(33, 150, 243)",
                                }}
                                date={`${el.created_at.split("T")[0]}`}
                                iconStyle={{ background: "#b91c1c", color: "#fff" }}
                                icon={<RxActivityLog />}
                            >
                                <h3 className="vertical-timeline-element-title">
                                    {el.MESSAGE}
                                </h3>
                            </VerticalTimelineElement>
                        ))}
                    </VerticalTimeline>
                </section>
            ) : (
                <p className={"text-center"}>No Activity Logs</p>
            )}
        </DashboardLayout>
    )
}
export default ActivityLogPage;