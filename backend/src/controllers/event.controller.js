import Event from "../models/Event.js";

/**
 * @desc   Create new event (Protected)
 * @route  POST /api/events
 */
export const createEvent = async (req, res) => {
  try {
    const { title, category, description, date, location, image } = req.body;

    if (!title || !category || !date || !location) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const event = await Event.create({
      title,
      category,
      description,
      date,
      location,
      image,
      createdBy: req.user
    });

    res.status(201).json({
      message: "Event created successfully",
      event
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc   Get all events (with filters)
 * @route  GET /api/events
 */
export const getAllEvents = async (req, res) => {
  try {
    const { category, location } = req.query;

    let filter = {};
    if (category) filter.category = category;
    if (location) filter.location = location;

    const events = await Event.find(filter).sort({ createdAt: -1 });

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc   Get single event by ID
 * @route  GET /api/events/:id
 */
export const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate(
      "createdBy",
      "name email"
    );

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
