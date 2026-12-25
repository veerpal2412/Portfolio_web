const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_ADDRESS =
  process.env.RESEND_FROM || "Veerpal <onboarding@resend.dev>";
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL;

/**
 * Escape HTML special characters so visitor input can't inject markup.
 */
const escapeHtml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

/**
 * Convert plain text to safe HTML with <br> line breaks.
 */
const textToHtml = (str = "") => escapeHtml(str).replace(/\n/g, "<br>");

/**
 * Determine priority label + color theme from subject/message
 */
const getPriorityTheme = (subject = "", message = "") => {
  const text = `${subject} ${message}`.toLowerCase();

  if (/job|hiring|role|opportunity|position|interview/.test(text)) {
    return {
      label: "JOB",
      emoji: "💼",
      badgeBg: "#fef3c7",
      badgeText: "#b45309",
      badgeBorder: "#f59e0b",
      headerFrom: "#f59e0b",
      headerTo: "#ef4444",
      accent: "#f59e0b",
    };
  }
  if (/project|quote|freelance|build|client|collab/.test(text)) {
    return {
      label: "CLIENT",
      emoji: "🚀",
      badgeBg: "#dbeafe",
      badgeText: "#1d4ed8",
      badgeBorder: "#3b82f6",
      headerFrom: "#3b82f6",
      headerTo: "#8b5cf6",
      accent: "#3b82f6",
    };
  }
  if (/urgent|asap|important/.test(text)) {
    return {
      label: "URGENT",
      emoji: "🔥",
      badgeBg: "#fee2e2",
      badgeText: "#b91c1c",
      badgeBorder: "#ef4444",
      headerFrom: "#ef4444",
      headerTo: "#ec4899",
      accent: "#ef4444",
    };
  }
  return {
    label: "GENERAL",
    emoji: "✨",
    badgeBg: "#ede9fe",
    badgeText: "#6d28d9",
    badgeBorder: "#8b5cf6",
    headerFrom: "#6366f1",
    headerTo: "#ec4899",
    accent: "#8b5cf6",
  };
};

/**
 * Send a contact-form submission to the portfolio owner
 * and an auto-reply to the visitor.
 */
const sendContactEmail = async (contact, options = {}) => {
  const name = String(contact?.name ?? "").trim();
  const email = String(contact?.email ?? "").trim();
  const subject = String(contact?.subject ?? "").trim();
  const message = String(contact?.message ?? "").trim();

  if (!NOTIFICATION_EMAIL) {
    throw new Error("NOTIFICATION_EMAIL environment variable is not set");
  }
  if (!name || !email || !subject || !message) {
    throw new Error("Missing required contact fields");
  }

  const theme = getPriorityTheme(subject, message);
  const priorityLabel = `[${theme.label}] `;

  // ---------- 1. Owner notification (colorful + animated) ----------
  const ownerText = `
Hello Veerpal,

You have received a new message through your portfolio website.

Priority: ${theme.label}
Name: ${name}
Email: ${email}
Subject: ${subject}

Message:
${message}

Portfolio Contact Form
  `.trim();

  const ownerHtml = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Message</title>
    <style>
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      @keyframes pulseGlow {
        0%, 100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.55); }
        50% { box-shadow: 0 0 0 10px rgba(99, 102, 241, 0); }
      }
      @keyframes slideIn {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      @keyframes bounceEmoji {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-4px); }
      }
      .animated-header {
        background-size: 200% 200% !important;
        animation: gradientShift 6s ease infinite;
      }
      .pulse-dot {
        animation: pulseGlow 2s infinite;
      }
      .card-anim {
        animation: slideIn 0.6s ease both;
      }
      .emoji-bounce {
        display: inline-block;
        animation: bounceEmoji 1.8s ease-in-out infinite;
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 50%,#312e81 100%);padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.45);">
            
            <!-- Rainbow top bar -->
            <tr>
              <td style="height:6px;line-height:6px;font-size:0;background:linear-gradient(90deg,#ff6b6b 0%,#feca57 25%,#48dbfb 50%,#1dd1a1 75%,#a29bfe 100%);">&nbsp;</td>
            </tr>

            <!-- Header -->
            <tr>
              <td class="animated-header" style="background:linear-gradient(135deg, ${theme.headerFrom} 0%, ${theme.headerTo} 100%);padding:28px 28px 24px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td>
                      <span class="emoji-bounce" style="font-size:28px;line-height:1;">${theme.emoji}</span>
                      <span style="display:inline-block;margin-left:8px;font-size:11px;font-weight:800;letter-spacing:1.5px;color:#ffffff;background:rgba(255,255,255,0.22);padding:6px 12px;border-radius:999px;border:1px solid rgba(255,255,255,0.4);vertical-align:middle;">
                        ${escapeHtml(theme.label)} INQUIRY
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding-top:14px;">
                      <h1 style="margin:0;font-size:24px;font-weight:800;color:#ffffff;letter-spacing:-0.5px;">
                        New Portfolio Message
                      </h1>
                      <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.88);">
                        A visitor just sent you a message — reply fast to keep momentum ⚡
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:26px 28px 8px;">
                
                <!-- Visitor info cards -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="card-anim">
                  <tr>
                    <td style="padding:10px 14px;background:linear-gradient(135deg,#f8fafc 0%,#eef2ff 100%);border-left:4px solid ${theme.accent};border-radius:10px;margin-bottom:8px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1px;color:#64748b;text-transform:uppercase;">From</div>
                      <div style="font-size:15px;font-weight:700;color:#0f172a;margin-top:2px;">${escapeHtml(name)}</div>
                    </td>
                  </tr>
                  <tr><td style="height:10px;line-height:10px;font-size:0;">&nbsp;</td></tr>
                  <tr>
                    <td style="padding:10px 14px;background:linear-gradient(135deg,#ecfeff 0%,#e0f2fe 100%);border-left:4px solid #06b6d4;border-radius:10px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1px;color:#64748b;text-transform:uppercase;">Email</div>
                      <div style="font-size:14px;font-weight:700;margin-top:2px;">
                        <a href="mailto:${escapeHtml(email)}" style="color:#0891b2;text-decoration:none;">${escapeHtml(email)}</a>
                      </div>
                    </td>
                  </tr>
                  <tr><td style="height:10px;line-height:10px;font-size:0;">&nbsp;</td></tr>
                  <tr>
                    <td style="padding:10px 14px;background:linear-gradient(135deg,#fefce8 0%,#fef3c7 100%);border-left:4px solid #eab308;border-radius:10px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1px;color:#64748b;text-transform:uppercase;">Subject</div>
                      <div style="font-size:14px;font-weight:700;color:#0f172a;margin-top:2px;">${escapeHtml(subject)}</div>
                    </td>
                  </tr>
                </table>

                <!-- Message box -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="card-anim" style="margin-top:20px;">
                  <tr>
                    <td style="padding:18px;background:linear-gradient(135deg,#f5f3ff 0%,#ede9fe 50%,#fdf2f8 100%);border:1.5px dashed ${theme.badgeBorder};border-radius:14px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:${theme.badgeText};text-transform:uppercase;margin-bottom:10px;">
                        💬 Message
                      </div>
                      <div style="font-size:14px;line-height:1.7;color:#1e293b;white-space:normal;">
                        ${textToHtml(message)}
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Priority badge -->
                <table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:18px;">
                  <tr>
                    <td style="padding:7px 14px;background:${theme.badgeBg};border:1.5px solid ${theme.badgeBorder};border-radius:999px;font-size:11px;font-weight:800;letter-spacing:0.6px;color:${theme.badgeText};">
                      ${theme.emoji} PRIORITY: ${escapeHtml(theme.label)}
                    </td>
                  </tr>
                </table>

                <!-- CTA -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:22px;">
                  <tr>
                    <td align="center">
                      <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}"
                         class="pulse-dot"
                         style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg,${theme.headerFrom} 0%,${theme.headerTo} 100%);color:#ffffff;border-radius:12px;text-decoration:none;font-weight:800;font-size:14px;letter-spacing:0.4px;box-shadow:0 8px 20px rgba(99,102,241,0.35);">
                        ↩️ Reply to ${escapeHtml(name)}
                      </a>
                    </td>
                  </tr>
                </table>

                <div style="height:22px;line-height:22px;font-size:0;">&nbsp;</div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:18px 28px 24px;background:linear-gradient(180deg,#f8fafc 0%,#eef2ff 100%);border-top:1px solid #e2e8f0;text-align:center;">
                <div style="font-size:11px;color:#64748b;line-height:1.6;">
                  ✨ Sent from your portfolio contact form<br/>
                  <span style="color:#94a3b8;">Veerpal • Software Developer</span>
                </div>
                <div style="margin-top:10px;font-size:16px;letter-spacing:6px;color:${theme.accent};">● ● ● ● ●</div>
              </td>
            </tr>

            <!-- Rainbow bottom bar -->
            <tr>
              <td style="height:5px;line-height:5px;font-size:0;background:linear-gradient(90deg,#a29bfe 0%,#1dd1a1 25%,#48dbfb 50%,#feca57 75%,#ff6b6b 100%);">&nbsp;</td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  const { data, error } = await resend.emails.send({
    from: FROM_ADDRESS,
    to: NOTIFICATION_EMAIL,
    replyTo: email,
    subject: `${priorityLabel}New Portfolio Message: ${subject}`,
    text: ownerText,
    html: ownerHtml,
  });

  if (error) {
    console.error("Owner Email Error:", error);
    throw new Error(error.message || "Failed to send notification email");
  }

  console.log("Owner notification sent:", data?.id);

  // ---------- 2. Visitor auto-reply (colorful) ----------
  const replyWindow =
    /urgent|asap/i.test(subject) || /urgent|asap/i.test(message)
      ? "within 12 hours"
      : "within 24 hours";

  const visitorText = `
Hello ${name},

Thank you for contacting me through my portfolio website.
I have successfully received your message and will get back to you ${replyWindow}.

Your Message:
${message}

Best Regards,
Veerpal
Software Developer
  `.trim();

  const visitorHtml = `
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <style>
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      .animated-header {
        background-size: 200% 200% !important;
        animation: gradientShift 6s ease infinite;
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#0f172a 0%,#1e1b4b 100%);padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:20px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,0.45);">
            <tr><td style="height:6px;line-height:6px;font-size:0;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899,#f59e0b);">&nbsp;</td></tr>
            <tr>
              <td class="animated-header" style="background:linear-gradient(135deg,#3b82f6 0%,#8b5cf6 50%,#ec4899 100%);padding:28px;">
                <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;">🎉 Thanks for reaching out!</h1>
                <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.9);">Your message has been received</p>
              </td>
            </tr>
            <tr>
              <td style="padding:26px 28px;font-size:14px;line-height:1.7;color:#1e293b;">
                <p style="margin:0 0 12px;">Hello <strong>${escapeHtml(name)}</strong>,</p>
                <p style="margin:0 0 16px;">Thank you for contacting me through my portfolio website. I&apos;ve received your message and will get back to you <strong style="color:#8b5cf6;">${replyWindow}</strong>.</p>
                <div style="padding:16px;background:linear-gradient(135deg,#f5f3ff 0%,#fdf2f8 100%);border-left:4px solid #8b5cf6;border-radius:10px;font-size:13px;color:#334155;">
                  <div style="font-weight:800;font-size:11px;letter-spacing:1px;color:#6d28d9;margin-bottom:8px;">📩 YOUR MESSAGE</div>
                  ${textToHtml(message)}
                </div>
                <p style="margin:20px 0 4px;">Best regards,</p>
                <p style="margin:0;font-weight:800;color:#0f172a;">Veerpal</p>
                <p style="margin:2px 0 0;font-size:12px;color:#64748b;">Software Developer</p>
              </td>
            </tr>
            <tr><td style="height:5px;line-height:5px;font-size:0;background:linear-gradient(90deg,#ec4899,#f59e0b,#3b82f6);">&nbsp;</td></tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
  `.trim();

  try {
    const sendOptions = {
      from: FROM_ADDRESS,
      to: email,
      subject: "Thank You for Contacting Me!",
      text: visitorText,
      html: visitorHtml,
    };

    if (options.idempotencyKey) {
      sendOptions.headers = {
        "Idempotency-Key": `reply-${options.idempotencyKey}`,
      };
    }

    const { data: replyData, error: replyError } =
      await resend.emails.send(sendOptions);

    if (replyError) {
      console.warn("Visitor Auto Reply Error:", replyError);
    } else {
      console.log("Visitor auto reply sent:", replyData?.id);
    }
  } catch (err) {
    console.warn("Visitor Auto Reply threw:", err);
  }

  return data;
};

module.exports = sendContactEmail;