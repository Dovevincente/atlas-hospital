import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    department: {
      type: String,
      required: true,
    },

    doctor: {
      type: String,
      required: true,
    },

    appointmentDate: {
      type: String,
      required: true,
    },

    message: {
      type: String,
      trim: true,
    },
  },
  { 
    timestamps: true 
  }
);

const Appointment = mongoose.model("Appointment", appointmentSchema);

export default Appointment;