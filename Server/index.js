import express from "express";
import cors from "cors";
import connectDb from "./config/db_connection.js";
import Employee from "./Models/employees.js";

const app = express();

connectDb();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Hello, World");
});


app.post("/add-employee", async (req, res) => {

  try {

    const {
      empFullName,
      empEmail,
      empRole,
      empDepartment,
      empJoinDate
    } = req.body;


    const employee = await Employee.create({
      employee_fullname: empFullName,
      employee_email: empEmail,
      employee_role: empRole,
      employee_department: empDepartment,
      employee_joinDate: empJoinDate
    });


    res.status(201).json({
      message: "Employee added successfully",
      employee
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message
    });

  }

});


app.get("/employees", async (req, res) => {
  try {
    const employees = await Employee.find();

    res.status(200).json({
      message: "Employees fetched successfully",
      employees,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});