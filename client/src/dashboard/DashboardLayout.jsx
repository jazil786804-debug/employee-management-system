import { Outlet } from "react-router-dom";
import Sidebar from "./Components/Sidebar";
import TopNavbar from "./Components/TopNavbar";

const DashboardLayout = () => {
  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        <TopNavbar />

        <main className="flex-1 p-6 overflow-y-auto">

          {/* Pages Render Here */}
          <Outlet />

        </main>

      </div>

    </div>
  );
};

export default DashboardLayout;