import {
  FaUsers,
  FaUserPlus,
  FaBuilding,
  FaMoneyBillWave,
} from "react-icons/fa";

const DashboardHome = () => {
  const cards = [
    {
      title: "Total Employees",
      value: "120",
      icon: <FaUsers size={30} />,
      bg: "from-blue-500 to-blue-700",
    },
    {
      title: "New Employees",
      value: "15",
      icon: <FaUserPlus size={30} />,
      bg: "from-green-500 to-green-700",
    },
    {
      title: "Departments",
      value: "08",
      icon: <FaBuilding size={30} />,
      bg: "from-purple-500 to-purple-700",
    },
    {
      title: "Monthly Salary",
      value: "$75K",
      icon: <FaMoneyBillWave size={30} />,
      bg: "from-orange-400 to-orange-600",
    },
  ];

  return (
    <div className="space-y-8">

      {/* Welcome Banner */}

      <div className="bg-gradient-to-r from-indigo-700 via-blue-600 to-cyan-500 rounded-3xl p-8 text-white shadow-xl">
        <h1 className="text-4xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="mt-3 text-blue-100 text-lg">
          Manage employees, departments and salaries easily.
        </p>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className={`bg-gradient-to-r ${card.bg} rounded-2xl text-white p-6 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300`}
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-white/90">
                  {card.title}
                </p>

                <h2 className="text-4xl font-bold mt-3">
                  {card.value}
                </h2>
              </div>

              <div className="bg-white/20 p-4 rounded-full">
                {card.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* Recent Employees */}

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

        <div className="flex justify-between items-center px-6 py-5 border-b">
          <h2 className="text-2xl font-bold">
            Recent Employees
          </h2>

          <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-gray-100 text-gray-700">

              <tr>
                <th className="p-4 text-left">Name</th>
                <th className="text-left">Department</th>
                <th className="text-left">Email</th>
                <th className="text-left">Status</th>
              </tr>

            </thead>

            <tbody>

              <tr className="border-b hover:bg-blue-50 duration-200">
                <td className="p-4 font-semibold">Ali Khan</td>
                <td>IT</td>
                <td>ali@gmail.com</td>

                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    Active
                  </span>
                </td>
              </tr>

              <tr className="border-b hover:bg-blue-50 duration-200">
                <td className="p-4 font-semibold">Ahmed Raza</td>
                <td>HR</td>
                <td>ahmed@gmail.com</td>

                <td>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                    Pending
                  </span>
                </td>
              </tr>

              <tr className="hover:bg-blue-50 duration-200">
                <td className="p-4 font-semibold">Sara Malik</td>
                <td>Finance</td>
                <td>sara@gmail.com</td>

                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    Active
                  </span>
                </td>
              </tr>

            </tbody>

          </table>

        </div>
      </div>

    </div>
  );
};

export default DashboardHome;