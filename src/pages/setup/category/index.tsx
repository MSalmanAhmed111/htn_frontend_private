import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import CategoryService from "@/services/category.service.tsx";
import {CATEGORY_COLS} from "@/components/modules/setup/category/category-columns.tsx";
import {CategoryDataTable} from "@/components/modules/setup/category/category-data-table.tsx";

const CategoryPage=()=>{
    const {useFetchAllCategories}=CategoryService()
    const {data:categoryData,isLoading:isCategoryDataLoading}=useFetchAllCategories()
  return(
      <DashboardLayout>
          {isCategoryDataLoading?<LoadingPage/>:<>
          {categoryData&&<CategoryDataTable columns={CATEGORY_COLS} data={categoryData?.data}/>}
          </>}
      </DashboardLayout>
  )
}
export default CategoryPage;
