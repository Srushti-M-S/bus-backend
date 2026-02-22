const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const Bus = require("../models/Bus");

// CREATE BOOKING
router.post("/", async (req, res) => {
  try {
    const { busId, passengerName, seatsBooked } = req.body;

    const bus = await Bus.findById(busId);

    if (!bus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    if (bus.totalSeats < seatsBooked) {
      return res.status(400).json({ message: "Not enough seats available" });
    }

    const totalPrice = seatsBooked * bus.price;

    const newBooking = new Booking({
      busId,
      passengerName,
      seatsBooked,
      totalPrice,
    });

    await newBooking.save();

    bus.totalSeats -= seatsBooked;
    await bus.save();

    res.status(201).json(newBooking);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ✅ GET ALL BOOKINGS
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("busId");
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// DELETE BUS
router.delete("/:id", async (req, res) => {
  try {
    const deletedBus = await Bus.findByIdAndDelete(req.params.id);

    if (!deletedBus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    res.json({ message: "Bus deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;