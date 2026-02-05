import Header from "@/components/layout/Header";
import { Sidebar } from "../components/layout/Sidebar";
import Footer from "@/modules/dashboard/Footer";
import useLocationTracker from "@/hooks/useLocationTracker";

function DashboardLayout({ children }) {
  
  useLocationTracker()
  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-auto p-6">{children}</main>

        <div className="text-center p-2">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
