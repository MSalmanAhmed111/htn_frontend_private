
import AllRoutes from "@/router";
import ReactQueryProvider from "@/providers/react-query-provider.tsx";
import { Toaster } from "@/components/ui/sonner"

function App() {
    return(
        <ReactQueryProvider>
            <AllRoutes/>
            <Toaster />
        </ReactQueryProvider>
    )
}

export default App
