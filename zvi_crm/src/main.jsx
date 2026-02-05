import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { RouterProvider } from "react-router-dom";
import { router } from "./Component/Routes/Route";
import DashboardContextProvider from "./hooks/DashboardContextProvider";
import { Toaster } from "react-hot-toast";
import { HelmetProvider } from "react-helmet-async";
import { BreakProvider } from "./hooks/BreakContext";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <BreakProvider></BreakProvider>
      <DashboardContextProvider>
        <RouterProvider router={router} />
        <Toaster position="top-center" reverseOrder={false} />
      </DashboardContextProvider>
    </HelmetProvider>
  </StrictMode>
);
