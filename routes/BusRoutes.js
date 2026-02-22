
/*const express = require("express");
const router = express.Router();
const Bus = require("../models/Bus");
const auth = require("../middleware/authMiddleware");

// GET all buses
router.get("/", async (req, res) => {
  try {
    const buses = await Bus.find();
    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// ADD bus
router.post("/", async (req, res) => {
  try {
    const newBus = new Bus(req.body);
    await newBus.save();
    res.status(201).json(newBus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE bus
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
// UPDATE BUS
router.put("/:id", async (req, res) => {
  try {
    const updatedBus = await Bus.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedBus) {
      return res.status(404).json({ message: "Bus not found" });
    }

    res.json(updatedBus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});


module.exports = router;*/
const express = require("express");
const router = express.Router();
const Bus = require("../models/Bus");

router.get("/", async (req, res) => {
  const buses = await Bus.find();
  res.json(buses);
});

router.post("/add", async (req, res) => {
  const newBus = new Bus(req.body);
  await newBus.save();
  res.json({ message: "Bus Added" });
});

router.delete("/:id", async (req, res) => {
  await Bus.findByIdAndDelete(req.params.id);
  res.json({ message: "Bus Deleted" });
});

module.exports = router;