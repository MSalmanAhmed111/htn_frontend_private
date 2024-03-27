import DashboardLayout from "@/components/layouts/dashboard-layout.tsx";
import {PRODUCT_COLS} from "@/components/modules/setup/products/product-columns.tsx";
import ProductService from "@/services/product.service.tsx";
import LoadingPage from "@/components/common/loaders/loading-page.tsx";
import {ProductDataTable} from "@/components/modules/setup/products/product-data-table.tsx";
import tokenService from "@/services/token.service.ts";

const ProductPage=()=>{
    const {useFetchAllProducts}=ProductService()
    const company=tokenService.getCompany();
    const payload={
        comp_code:company?.COMP_CODE,
    }
    const {data:productData,isLoading:isProductDataLoading}=useFetchAllProducts(payload)
  return(
      <DashboardLayout>
          {isProductDataLoading?<LoadingPage/>:<>
          {productData&&<ProductDataTable columns={PRODUCT_COLS} data={productData?.data}/>}
          </>}
      </DashboardLayout>
  )
}
export default ProductPage;
