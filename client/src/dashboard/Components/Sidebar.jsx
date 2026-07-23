import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaUserPlus,
  FaUsers,
  FaCog,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 bg-slate-900 text-white flex flex-col">

      <div className="text-3xl font-bold text-center py-6 border-b border-slate-700">
        EmployeeMS
      </div>

      <nav className="flex flex-col mt-6">

        <NavLink
          to="/dashboard"
          end
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-4 hover:bg-blue-600 ${
              isActive && "bg-blue-600"
            }`
          }
        >
          <FaHome />
          Dashboard
        </NavLink>

        <NavLink
          to="/dashboard/add-employee"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-4 hover:bg-blue-600 ${
              isActive && "bg-blue-600"
            }`
          }
        >
          <FaUserPlus />
          Add Employee
        </NavLink>

        <NavLink
          to="/dashboard/employees"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-4 hover:bg-blue-600 ${
              isActive && "bg-blue-600"
            }`
          }
        >
          <FaUsers />
          Employees
        </NavLink>

        <NavLink
          to="/dashboard/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-4 hover:bg-blue-600 ${
              isActive && "bg-blue-600"
            }`
          }
        >
          <FaCog />
          Settings
        </NavLink>

      </nav>
    </div>
  );
};

export default Sidebar;