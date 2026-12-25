
const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const sendContactEmail = async (contact) => {
  const { name, email, subject, message } = contact;

  // 1. Send notification to portfolio owner
  const { data, error } = await resend.emails.send({
    from: "Portfolio Contact Form <onboarding@resend.dev>",
    to: process.env.NOTIFICATION_EMAIL,
    replyTo: email,
    subject: `New Portfolio Message: ${subject}`,
    text: `
Hello Veerpal,

You have received a new message through your portfolio website.

Visitor Details:

Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

Portfolio Contact Form
    `,
  });

  if (error) {
    console.error("Owner Email Error:", error);
    throw new Error(error.message);
  }

  console.log("Owner notification sent:", data.id);

  // 2. Automatic reply to visitor
  const { data: replyData, error: replyError } =
    await resend.emails.send({
      from: "Portfolio Contact Form <onboarding@resend.dev>",
      to: email,
      subject: "Thank You for Contacting Me!",
      text: `
Hello ${name},

Thank you for contacting me through my portfolio website.

I have successfully received your message.

I will review your message and get back to you as soon as possible.

Your Message:
${message}

Best Regards,
Veerpal
Software Developer
Portfolio Website
      `,
    });

  if (replyError) {
    console.error("Visitor Auto Reply Error:", replyError);
  } else {
    console.log("Visitor auto reply sent:", replyData.id);
  }

  return data;
};

module.exports = sendContactEmail;
