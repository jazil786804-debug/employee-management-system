import { useState } from "react";
import axios from "axios";
import { UserCircle2, Upload } from "lucide-react";

export default function AddEmployee() {
  const [empFullName, setEmpFullName] = useState("");
  const [empEmail, setEmpEmail] = useState("");
  const [empRole, setEmpRole] = useState("");
  const [empDepartment, setEmpDepartment] = useState("Engineering");
  const [empJoinDate, setEmpJoinDate] = useState("");

  const handleSubmission = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/add-employee",
        {
          empFullName,
          empEmail,
          empRole,
          empDepartment,
          empJoinDate,
        }
      );
      setEmpFullName("");
      setEmpEmail("");
      setEmpRole("");
      setEmpDepartment("Engineering");
      setEmpJoinDate("");
    } catch (error) {
      console.log(error);
      alert("Something went wrong!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-indigo-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white">
          <h2 className="text-3xl font-bold">Add Employee</h2>
          <p className="mt-2 text-blue-100">
            Fill in the details to onboard a new team member.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmission} className="p-8 space-y-6">

          {/* Avatar */}
          <div className="flex flex-col sm:flex-row items-center gap-5">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <UserCircle2 size={55} />
            </div>

            <button
              type="button"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl transition"
            >
              <Upload size={18} />
              Upload Photo
            </button>
          </div>

          {/* Inputs */}
          <div className="grid md:grid-cols-2 gap-6">

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter Full Name"
                value={empFullName}
                onChange={(e) => setEmpFullName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="Enter Email"
                value={empEmail}
                onChange={(e) => setEmpEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Job Role
              </label>

              <input
                type="text"
                placeholder="Enter Job Role"
                value={empRole}
                onChange={(e) => setEmpRole(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block mb-2 font-medium text-gray-700">
                Department
              </label>

              <select
                value={empDepartment}
                onChange={(e) => setEmpDepartment(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Engineering</option>
                <option>Design</option>
                <option>Marketing</option>
                <option>Human Resources</option>
                <option>Sales</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium text-gray-700">
                Joining Date
              </label>

              <input
                type="date"
                value={empJoinDate}
                onChange={(e) => setEmpJoinDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-gray-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4">

            <button
              type="reset"
              onClick={() => {
                setEmpFullName("");
                setEmpEmail("");
                setEmpRole("");
                setEmpDepartment("Engineering");
                setEmpJoinDate("");
              }}
              className="px-6 py-3 rounded-xl bg-gray-200 hover:bg-gray-300 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold"
            >
              Add Employee
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}