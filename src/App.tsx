
import AllRoutes from "@/router";
import ReactQueryProvider from "@/providers/react-query-provider.tsx";
import { Toaster } from "@/components/ui/sonner"
import InterceptorInitialization from "@/lib/config/interceptor-initialization.tsx";

function App() {
    return(
        <ReactQueryProvider>
            <InterceptorInitialization/>
            <AllRoutes/>
            <Toaster />
        </ReactQueryProvider>
    )
}

export default App
