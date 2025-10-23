const Event = require("../models/event");

exports.addEvent = async (req, res) => {
  try {
    const { title, description, startDate, endDate, image } = req.body;

    if (!title || !description || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newEvent = await Event.create({
      title,
      description,
      image,
      startDate,
      endDate
    });

    res.status(201).json(newEvent);
  } catch (error) {
    console.error("Error adding event:", error);
    res.status(500).json({ message: "Server error" });
  }
};

exports.getEvents = async (req, res) => {
  try {
    const events = await Event.getAll();
    res.json(events);
  } catch (error) {
    console.error("Error fetching events:", error);
    res.status(500).json({ message: "Server error" });
  }
};
