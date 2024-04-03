import Header from "@/components/widgets/header";
import {useState} from "react";

const PendingPage=()=>{
    const [sidebarOpen,setSidebarOpen]=useState(false)
  return(
      <div className={"flex flex-col"}>
          <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen}/>
          <div className={"flex flex-col justify-center items-center"}>
              <h1 className={"text-3xl font-bold mt-20 text-zinc-900"}>Please Wait You Are Being Approved</h1>
          </div>
      </div>
  )
}
export default PendingPage;