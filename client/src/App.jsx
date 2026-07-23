import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import AppLayout from "./AppLayout";
import DashboardLayout from "./dashboard/DashboardLayout";
import AddEmployees from "./dashboard/pages/AddEmpolyees";
import Employees from "./dashboard/pages/Employees";
import DashboardHome from "./dashboard/pages/DashboardHome";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Route>
        <Route path="/dashboard" element={<DashboardLayout />}>

          <Route index element={<DashboardHome />} />

          <Route
            path="add-employee"
            element={<AddEmployees />}
          />

          <Route
            path="employees"
            element={<Employees />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;