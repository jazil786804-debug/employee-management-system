import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema(
  {
    employee_fullname: {
      type: String,
      required: true,
      trim: true,
    },

    employee_email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    employee_role: {
      type: String,
      required: true,
      trim: true,
    },

    employee_department: {
      type: String,
      required: true,
      trim: true,
    },

    employee_joinDate: {
      type: Date,
      required: true,
    },

    employee_image: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;