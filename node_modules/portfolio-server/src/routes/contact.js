import { Router } from "express";
import ContactMessage from "../models/ContactMessage.js";

const router = Router();
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

router.post("/", async (req, res, next) => {
  const { name, email, message } = req.body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    !emailPattern.test(email.trim()) ||
    !message.trim() ||
    name.trim().length > 100 ||
    email.trim().length > 254 ||
    message.trim().length > 3000
  ) {
    return res.status(400).json({ message: "Please provide a name, valid email, and message within the allowed length." });
  }

  try {
    await ContactMessage.create({
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
    });
    return res.status(201).json({ message: "Message received." });
  } catch (error) {
    return next(error);
  }
});

export default router;
