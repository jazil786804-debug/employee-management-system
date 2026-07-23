import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaEdit, FaTrash, FaSearch, FaPlus } from "react-icons/fa";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const res = await axios.get("http://localhost:3000/employees");
      setEmployees(res.data.employees);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:3000/employee/${id}`);
      fetchEmployees();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredEmployees = employees.filter((employee) =>
    employee.employee_fullname
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}

      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-6 text-white shadow-xl flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold">Employees List</h2>

          <p className="text-blue-100 mt-2">
            Manage all employees from one place.
          </p>
        </div>

        <Link
          to="/dashboard/add-employee"
          className="bg-white text-blue-600 font-semibold px-5 py-3 rounded-xl hover:bg-gray-100 duration-300 flex items-center gap-2"
        >
          <FaPlus />
          Add Employee
        </Link>
      </div>

      {/* Search */}

      <div className="bg-white rounded-2xl shadow-lg p-5">
        <div className="relative">
          <FaSearch className="absolute left-4 top-4 text-gray-400" />

          <input
            type="text"
            placeholder="Search Employee..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Table */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="p-4 text-left">#</th>
                <th className="text-left">Name</th>
                <th className="text-left">Email</th>
                <th className="text-left">Role</th>
                <th className="text-left">Department</th>
                <th className="text-left">Joining Date</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee, index) => (
                  <tr
                    key={employee._id}
                    className="border-b hover:bg-blue-50 duration-200"
                  >
                    <td className="p-4 font-semibold">{index + 1}</td>

                    <td>{employee.employee_fullname}</td>

                    <td>{employee.employee_email}</td>

                    <td>{employee.employee_role}</td>

                    <td>
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {employee.employee_department}
                      </span>
                    </td>

                    <td>
                      {new Date(
                        employee.employee_joinDate
                      ).toLocaleDateString()}
                    </td>

                    <td>
                      <div className="flex justify-center gap-3">
                        <Link
                          to={`/dashboard/edit-employee/${employee._id}`}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white p-3 rounded-lg duration-300"
                        >
                          <FaEdit />
                        </Link>

                        <button
                          onClick={() => deleteEmployee(employee._id)}
                          className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-lg duration-300"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-8 text-gray-500"
                  >
                    No Employees Found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Employees;
