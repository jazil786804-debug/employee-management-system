import { FaBell, FaUserCircle } from "react-icons/fa";

const TopNavbar = () => {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

      <h2 className="text-2xl font-bold">
        Employee Management System
      </h2>

      <div className="flex items-center gap-5">

        <FaBell size={22} />

        <div className="flex items-center gap-2">

          <FaUserCircle size={35} />

          <div>

            <p className="font-semibold">Admin</p>

            <small>admin@gmail.com</small>

          </div>

        </div>

      </div>

    </div>
  );
};

export default TopNavbar;