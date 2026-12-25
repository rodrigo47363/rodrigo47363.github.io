import {StrictMode} from "react";
import {createRoot} from "react-dom/client";
import {HashRouter} from "react-router-dom";
import App from "./App";
import "./styles.css";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 30_000,
        },
    },
});

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <HashRouter>
                <App />
            </HashRouter>
        </QueryClientProvider>
    </StrictMode>,
);

requestAnimationFrame(() => {
    requestAnimationFrame(() => {
        document.documentElement.classList.add("theme-ready");
    });
});
