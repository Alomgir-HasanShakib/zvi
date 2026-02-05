import { createBrowserRouter } from "react-router-dom";

import HomePage from "../../modules/dashboard/HomePage";
import DashboardLayout from "@/layouts/DashboardLayout";
import Signin from "@/modules/auth/Signin";
// import Signup from "@/modules/auth/SignUp";
import ManageData from "@/modules/dashboard/ManageData";
import CompletedData from "@/modules/dashboard/CompletedData";
import Profile from "@/modules/dashboard/Profile";
import { DataProcess } from "@/modules/dashboard/sections/DataProcess";
import PrivateRoute from "@/modules/auth/PrivateRoute";
import CreateUser from "@/modules/dashboard/CreateUser";
import UpdateProfile from "@/modules/dashboard/UpdateProfile";
import SpeedDialActions from "@/components/SpeedDial";
import UserReport from "@/components/UserReports";
import ManageUser from "@/modules/dashboard/AdminDashboard/ManageUser";
import TVC from "@/modules/dashboard/TVC";
import DataProcessTVC from "@/modules/dashboard/sections/TVC/DataProcessTVC";
import CompletedCallingData from "@/modules/dashboard/CompletedCallingData";

import AgentTrack from "@/pages/admin/AgentTrack";
import FieldTeamPage from "@/pages/admin/FieldTeamPage";

import FieldDistribution from "@/pages/admin/FieldDistribution";
import AdminDocumentReview from "@/pages/admin/AdminDocumentReview";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute />,
    errorElement: "",
    children: [
      {
        index: true,
        element: (
          <DashboardLayout>
            {" "}
            <HomePage />{" "}
          </DashboardLayout>
        ),
      },
      {
        path: "create-user",
        element: (
          <DashboardLayout>
            <CreateUser />
          </DashboardLayout>
        ),
      },
      {
        path: "complete-data",
        element: (
          <DashboardLayout>
            {" "}
            <CompletedData />{" "}
          </DashboardLayout>
        ),
      },
      {
        path: "whatsapp-messaging",
        element: (
          <DashboardLayout> {/* <CompletedData />{" "} */}</DashboardLayout>
        ),
      },
      {
        path: "field-team",
        element: <DashboardLayout> {<FieldTeamPage />}</DashboardLayout>,
      },
      {
        path: "admin/track/:agentId",
        element: <DashboardLayout> {<AgentTrack />}</DashboardLayout>,
      },
      {
        path: "profile",
        element: (
          <DashboardLayout>
            {" "}
            <Profile />{" "}
          </DashboardLayout>
        ),
      },
      {
        path: "update-profile/:_id",
        element: (
          <DashboardLayout>
            <UpdateProfile />
          </DashboardLayout>
        ),
      },

      {
        path: "field-data-distribute",
        element: (
          <DashboardLayout>
            <FieldDistribution />
          </DashboardLayout>
        ),
      },
      {
        path: "field/document-review",
        element: (
          <DashboardLayout>
            <AdminDocumentReview />
          </DashboardLayout>
        ),
      },

      {
        path: "/data-process-calling/:id",
        element: (
          <DashboardLayout>
            {" "}
            <DataProcessTVC />{" "}
          </DashboardLayout>
        ),
      },

      {
        path: "/tvc",
        element: (
          <DashboardLayout>
            <TVC />
          </DashboardLayout>
        ),
      },

      {
        path: "/completed-data-calling",
        element: (
          <DashboardLayout>
            <CompletedCallingData />
          </DashboardLayout>
        ),
      },

      {
        path: "/manage-user",
        element: (
          <DashboardLayout>
            <ManageUser />
          </DashboardLayout>
        ),
      },
      {
        path: "/user-report",
        element: (
          <DashboardLayout>
            <UserReport />
          </DashboardLayout>
        ),
      },
    ],
  },
  {
    path: "/signin",
    element: <Signin />,
  },
  {
    path: "*",
    element: <Signin />,
  },
  {
    path: "/break-page",
    element: <SpeedDialActions />,
  },
]);
