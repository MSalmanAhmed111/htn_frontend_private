import {DataTable} from "@/components/ui/data-table.tsx";
import {DISTRIBUTOR_COLS} from "@/components/modules/setup/distributor/distributor-columns.tsx";
import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";


const dummyDistributorData= [
    {
        CODE: 'D001',
        NAME: 'John Doe',
        DIST_TYPE: 'Type A',
        ADVANCE_TAX: '1000',
        USER_ID: 'user001'
    },
    {
        CODE: 'D002',
        NAME: 'Jane Smith',
        DIST_TYPE: 'Type B',
        ADVANCE_TAX: '1500',
        USER_ID: 'user002'
    },
    {
        CODE: 'D003',
        NAME: 'Alice Johnson',
        DIST_TYPE: 'Type C',
        ADVANCE_TAX: '1200',
        USER_ID: 'user003'
    },
    {
        CODE: 'D004',
        NAME: 'Bob Brown',
        DIST_TYPE: 'Type A',
        ADVANCE_TAX: '900',
        USER_ID: 'user004'
    },
    {
        CODE: 'D005',
        NAME: 'Eve Wilson',
        DIST_TYPE: 'Type B',
        ADVANCE_TAX: '2000',
        USER_ID: 'user005'
    }
];

const DistributorPage=()=>{
  return(
      <DashboardLayout>
          <DataTable columns={DISTRIBUTOR_COLS} data={dummyDistributorData}/>
      </DashboardLayout>
  )
}
export default DistributorPage;
