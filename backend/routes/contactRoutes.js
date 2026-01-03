import express from "express";
import Contact from "../models/Contact.js";

const router = express.Router();

// POST: Add new contact
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json(contact);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Fetch contacts (sorted)
router.get("/", async (req, res) => {
  const sortOrder = req.query.sort === "asc" ? 1 : -1;
  const contacts = await Contact.find().sort({ createdAt: sortOrder });
  res.json(contacts);
});

export default router;
