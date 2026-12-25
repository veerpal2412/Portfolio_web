const express = require("express");
const router = express.Router();

const Contact = require("../models/Contact");
const sendContactEmail = require("../config/Email");

router.post("/", async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const newContact = new Contact({
      name,
      email,
      subject,
      message,
    });

    await newContact.save();

    console.log("Contact saved in MongoDB!");

    let notificationSent = false;

    try {
      const emailResponse = await sendContactEmail(newContact);

      notificationSent = true;

      console.log("Email sent:", emailResponse.id);

    } catch (emailError) {
      console.error("Email Error:", emailError.message);
    }

    return res.status(201).json({
      success: true,
      notificationSent,
      message: notificationSent
        ? "Your message has been sent successfully!"
        : "Message saved, but email could not be sent.",
    });

  } catch (error) {
    console.error("Contact API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong. Please try again.",
    });
  }
});

module.exports = router;