const { Resend } = require("resend");

const resend = new Resend(process.env.RESEND_API_KEY);

const FROM_ADDRESS =
  process.env.RESEND_FROM || "Veerpal <onboarding@resend.dev>";
const NOTIFICATION_EMAIL = process.env.NOTIFICATION_EMAIL;

// 👇 अपनी profile image ka public URL yahan daalein (ya env me PROFILE_IMAGE_URL set karein)
const PROFILE_IMAGE_URL =
  process.env.PROFILE_IMAGE_URL ||
  "https://portfolio-web-nu-three-98.vercel.app/profile.png";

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

  // ---------- 1. Owner notification ----------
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
        0%, 100% { box-shadow: 0 0 0 0 rgba(99, 102, 241, 0.45); }
        50% { box-shadow: 0 0 0 8px rgba(99, 102, 241, 0); }
      }
      @keyframes slideUp {
        0% { opacity: 0; transform: translateY(8px); }
        100% { opacity: 1; transform: translateY(0); }
      }
      .animated-header {
        background-size: 200% 200% !important;
        animation: gradientShift 6s ease infinite;
      }
      .pulse-btn {
        animation: pulseGlow 2s infinite;
      }
      .slide-card {
        animation: slideUp 0.5s ease both;
      }
    </style>
  </head>
  <body style="margin:0;padding:0;background-color:#0b1120;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#0b1120 0%,#111827 55%,#1e1b4b 100%);padding:32px 16px;">
      <tr>
        <td align="center">
          <!-- Main Square Container -->
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:2px;overflow:hidden;border:1px solid #334155;box-shadow:0 24px 60px rgba(0,0,0,0.55);">

            <!-- Top Color Accent -->
            <tr>
              <td style="height:6px;line-height:6px;font-size:0;background:linear-gradient(90deg,${theme.headerFrom},${theme.headerTo});">&nbsp;</td>
            </tr>

            <!-- Header with Side Profile Image -->
            <tr>
              <td class="animated-header" style="background:linear-gradient(135deg, ${theme.headerFrom} 0%, ${theme.headerTo} 100%);padding:24px 26px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <!-- Left: Square Profile Image -->
                    <td width="76" valign="middle" style="padding-right:18px;">
                      <img src="${PROFILE_IMAGE_URL}"
                           alt="Veerpal"
                           width="68"
                           height="68"
                           style="display:block;width:68px;height:68px;object-fit:cover;border-radius:2px;border:2px solid #ffffff;background:#0f172a;" />
                    </td>

                    <!-- Right: Branding + Badge -->
                    <td valign="middle">
                      <div style="font-size:11px;font-weight:800;letter-spacing:1.5px;color:rgba(255,255,255,0.92);text-transform:uppercase;">
                        VEERPAL • SOFTWARE DEVELOPER
                      </div>
                      <div style="margin-top:6px;">
                        <span style="display:inline-block;font-size:11px;font-weight:800;letter-spacing:1px;color:#ffffff;background:rgba(0,0,0,0.25);padding:5px 10px;border-radius:2px;border:1px solid rgba(255,255,255,0.45);">
                          ${theme.emoji} ${escapeHtml(theme.label)} INQUIRY
                        </span>
                      </div>
                    </td>
                  </tr>
                </table>

                <div style="margin-top:18px;padding-top:16px;border-top:1px solid rgba(255,255,255,0.25);">
                  <h1 style="margin:0;font-size:22px;font-weight:800;color:#ffffff;letter-spacing:-0.3px;">
                    New Portfolio Message
                  </h1>
                  <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.9);line-height:1.5;">
                    A visitor just contacted you via your portfolio website.
                  </p>
                </div>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:24px 26px 10px;background:#ffffff;">

                <!-- Visitor Details: Square Cards -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="slide-card">
                  <tr>
                    <td style="padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid ${theme.accent};border-radius:2px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:#64748b;text-transform:uppercase;">FROM</div>
                      <div style="font-size:15px;font-weight:700;color:#0f172a;margin-top:3px;">${escapeHtml(name)}</div>
                    </td>
                  </tr>
                  <tr><td style="height:10px;line-height:10px;font-size:0;">&nbsp;</td></tr>
                  <tr>
                    <td style="padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #06b6d4;border-radius:2px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:#64748b;text-transform:uppercase;">EMAIL</div>
                      <div style="font-size:14px;font-weight:700;margin-top:3px;">
                        <a href="mailto:${escapeHtml(email)}" style="color:#0891b2;text-decoration:none;">${escapeHtml(email)}</a>
                      </div>
                    </td>
                  </tr>
                  <tr><td style="height:10px;line-height:10px;font-size:0;">&nbsp;</td></tr>
                  <tr>
                    <td style="padding:12px 14px;background:#f8fafc;border:1px solid #e2e8f0;border-left:4px solid #eab308;border-radius:2px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:#64748b;text-transform:uppercase;">SUBJECT</div>
                      <div style="font-size:14px;font-weight:700;color:#0f172a;margin-top:3px;">${escapeHtml(subject)}</div>
                    </td>
                  </tr>
                </table>

                <!-- Message Box (Square) -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" class="slide-card" style="margin-top:18px;">
                  <tr>
                    <td style="padding:18px;background:#f8fafc;border:1px solid ${theme.badgeBorder};border-radius:2px;">
                      <div style="font-size:10px;font-weight:800;letter-spacing:1.2px;color:${theme.badgeText};text-transform:uppercase;margin-bottom:10px;">
                        💬 MESSAGE
                      </div>
                      <div style="font-size:14px;line-height:1.7;color:#1e293b;word-break:break-word;">
                        ${textToHtml(message)}
                      </div>
                    </td>
                  </tr>
                </table>

                <!-- Priority Tag + CTA (Square) -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:20px;">
                  <tr>
                    <td style="padding-bottom:14px;">
                      <span style="display:inline-block;padding:6px 12px;background:${theme.badgeBg};border:1px solid ${theme.badgeBorder};border-radius:2px;font-size:11px;font-weight:800;letter-spacing:0.6px;color:${theme.badgeText};">
                        ${theme.emoji} PRIORITY: ${escapeHtml(theme.label)}
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td align="left">
                      <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}"
                         class="pulse-btn"
                         style="display:inline-block;padding:13px 28px;background:linear-gradient(135deg,${theme.headerFrom} 0%,${theme.headerTo} 100%);color:#ffffff;border-radius:2px;text-decoration:none;font-weight:800;font-size:13px;letter-spacing:0.5px;">
                        ↩️ REPLY TO ${escapeHtml(name).toUpperCase()}
                      </a>
                    </td>
                  </tr>
                </table>

                <div style="height:20px;line-height:20px;font-size:0;">&nbsp;</div>
              </td>
            </tr>

            <!-- Footer with Small Image Side -->
            <tr>
              <td style="padding:16px 26px;background:#0f172a;color:#cbd5e1;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="44" valign="middle" style="padding-right:12px;">
                      <img src="${PROFILE_IMAGE_URL}"
                           alt="Veerpal"
                           width="36"
                           height="36"
                           style="display:block;width:36px;height:36px;object-fit:cover;border-radius:2px;border:1px solid #475569;" />
                    </td>
                    <td valign="middle">
                      <div style="font-size:12px;font-weight:700;color:#ffffff;">Veerpal</div>
                      <div style="font-size:11px;color:#94a3b8;">Software Developer • Portfolio Contact Form</div>
                    </td>
                  </tr>
                </table>
              </td>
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

  // ---------- 2. Visitor auto-reply ----------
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
  <body style="margin:0;padding:0;background-color:#0b1120;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:linear-gradient(135deg,#0b1120 0%,#1e1b4b 100%);padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:2px;overflow:hidden;border:1px solid #334155;box-shadow:0 24px 60px rgba(0,0,0,0.55);">
            <tr>
              <td style="height:6px;line-height:6px;font-size:0;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899);">&nbsp;</td>
            </tr>

            <!-- Header with Side Profile Image -->
            <tr>
              <td class="animated-header" style="background:linear-gradient(135deg,#3b82f6 0%,#8b5cf6 60%,#ec4899 100%);padding:24px 26px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="72" valign="middle" style="padding-right:16px;">
                      <img src="${PROFILE_IMAGE_URL}"
                           alt="Veerpal"
                           width="64"
                           height="64"
                           style="display:block;width:64px;height:64px;object-fit:cover;border-radius:2px;border:2px solid #ffffff;background:#0f172a;" />
                    </td>
                    <td valign="middle">
                      <h1 style="margin:0;font-size:20px;font-weight:800;color:#ffffff;">
                        Thanks for reaching out!
                      </h1>
                      <p style="margin:6px 0 0;font-size:13px;color:rgba(255,255,255,0.92);">
                        Veerpal • Software Developer
                      </p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:24px 26px;font-size:14px;line-height:1.7;color:#1e293b;">
                <p style="margin:0 0 12px;">Hello <strong>${escapeHtml(name)}</strong>,</p>
                <p style="margin:0 0 18px;">
                  Thank you for contacting me through my portfolio website.
                  I have received your message and will get back to you
                  <strong style="color:#7c3aed;">${replyWindow}</strong>.
                </p>

                <!-- Message Card (Square) -->
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td style="padding:16px;background:#f8fafc;border:1px solid #cbd5e1;border-left:4px solid #8b5cf6;border-radius:2px;font-size:13px;color:#334155;">
                      <div style="font-weight:800;font-size:11px;letter-spacing:1px;color:#6d28d9;margin-bottom:8px;">
                        📩 YOUR MESSAGE
                      </div>
                      ${textToHtml(message)}
                    </td>
                  </tr>
                </table>

                <p style="margin:20px 0 4px;">Best regards,</p>
                <p style="margin:0;font-weight:800;color:#0f172a;">Veerpal</p>
                <p style="margin:2px 0 0;font-size:12px;color:#64748b;">Software Developer</p>
              </td>
            </tr>

            <tr>
              <td style="height:5px;line-height:5px;font-size:0;background:linear-gradient(90deg,#3b82f6,#8b5cf6,#ec4899);">&nbsp;</td>
            </tr>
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