import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

/* CREATE APPOINTMENT */
router.post("/", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);

    const savedAppointment = await appointment.save();

    res.status(201).json(savedAppointment);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to create appointment",
    });
  }
});

export default router;