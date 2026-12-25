const express = require("express");
const { rateLimit } = require("express-rate-limit");
const { z } = require("zod");

const sendContactEmail = require("../config/Email");

const router = express.Router();

// ---------- Rate limiting: 5 requests / 15 min / IP ----------
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      code: "RATE_LIMITED",
      message: "Too many messages. Please try again in 15 minutes.",
    });
  },
});

// ---------- Validation schema ----------
const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(5000),
  website: z.string().optional(), // honeypot â€” should be empty
});

// ---------- POST /api/contact ----------
router.post("/", contactLimiter, async (req, res) => {
  // 1. Validate
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    const isEmailError = Boolean(fieldErrors.email);

    return res.status(400).json({
      success: false,
      code: isEmailError ? "INVALID_EMAIL" : "INVALID_INPUT",
      message: isEmailError
        ? "Please enter a valid email address."
        : "Please check your inputs and try again.",
      errors: fieldErrors,
    });
  }

  const { name, email, subject, message, website } = parsed.data;

  // 2. Honeypot â€” bot filled hidden field, pretend success
  if (website && website.trim().length > 0) {
    console.log("Honeypot triggered â€” dropping submission silently");
    return res.json({
      success: true,
      message: "Your message has been sent successfully!",
    });
  }

  // 3. Send emails
  try {
    const idempotencyKey = `${email}:${Date.now()}`;
    const result = await sendContactEmail(
      { name, email, subject, message },
      { idempotencyKey }
    );

    return res.json({
      success: true,
      message: "Your message has been sent successfully!",
      id: result?.id,
    });
  } catch (error) {
    console.error("Contact route error:", error);

    return res.status(500).json({
      success: false,
      code: "SEND_FAILED",
      message:
        "Couldn't send your message right now. Please email me directly at veerpal7267@gmail.com.",
    });
  }
});

module.exports = router;
