/**
 * Enquiry endpoint for the Plumbing & Heating template (Vercel Serverless Function).
 *
 * POST /api/enquiry  (JSON)
 *   { name, phone, email?, postcode, notes?, service?, property?, boiler?, urgency?, page?, _hp? }
 *
 * Environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY    – your Resend API key
 *   ENQUIRY_TO_EMAIL  – inbox that receives enquiries (comma-separate for several)
 *   ENQUIRY_FROM_EMAIL – optional verified sender, e.g. "Website <enquiries@yourdomain>"
 *                        Defaults to "Website Enquiries <onboarding@resend.dev>" (Resend's test sender).
 *
 * If RESEND_API_KEY or ENQUIRY_TO_EMAIL is missing, the function runs in demo mode and
 * returns HTTP 200 { ok: true, mode: "demo" } without sending anything.
 */

const MAX = { name: 100, phone: 40, email: 150, postcode: 12, notes: 2000, other: 200 };

function clean(value, max) {
  if (value == null) return "";
  return String(value).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, max || MAX.other);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function parseBody(req) {
  let body = req.body;
  if (body == null) return {};
  if (typeof body === "string") {
    try { return JSON.parse(body); } catch (e) {
      // fall back to form-encoded bodies
      return Object.fromEntries(new URLSearchParams(body));
    }
  }
  if (typeof body === "object") return body;
  return {};
}

function leadEmailHtml(d, business) {
  const rows = [
    ["Name", d.name],
    ["Phone", d.phone],
    ["Email", d.email],
    ["Postcode", d.postcode],
    ["Service", d.service],
    ["Property", d.property],
    ["Current boiler", d.boiler],
    ["Urgency", d.urgency],
    ["Notes", d.notes],
    ["Page", d.page],
  ].filter((r) => r[1]);
  const trs = rows.map(([k, v], i) =>
    '<tr style="background:' + (i % 2 ? "#F8FAFC" : "#FFFFFF") + '">' +
    '<td style="padding:10px 14px;color:#475569;font-weight:600;width:150px;vertical-align:top;border-bottom:1px solid #E2E8F0">' + escapeHtml(k) + "</td>" +
    '<td style="padding:10px 14px;color:#0F172A;border-bottom:1px solid #E2E8F0;white-space:pre-wrap">' +
    (k === "Phone" ? '<a href="tel:' + escapeHtml(v.replace(/\s+/g, "")) + '" style="color:#0B3D91">' + escapeHtml(v) + "</a>"
      : k === "Email" ? '<a href="mailto:' + escapeHtml(v) + '" style="color:#0B3D91">' + escapeHtml(v) + "</a>"
      : escapeHtml(v)) +
    "</td></tr>"
  ).join("");
  return '<!DOCTYPE html><html><body style="margin:0;background:#F8FAFC;font-family:Arial,Helvetica,sans-serif">' +
    '<div style="max-width:620px;margin:0 auto;padding:24px">' +
    '<div style="background:#0B3D91;color:#FFFFFF;padding:18px 22px;border-radius:12px 12px 0 0">' +
    '<div style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#FED7AA">New website enquiry</div>' +
    '<div style="font-size:22px;font-weight:700;margin-top:4px">' + escapeHtml(business || "Website") + "</div></div>" +
    '<table role="presentation" style="width:100%;border-collapse:collapse;background:#FFFFFF;border:1px solid #E2E8F0;border-top:4px solid #EA580C;border-radius:0 0 12px 12px">' + trs + "</table>" +
    '<p style="color:#475569;font-size:12px;margin-top:16px">Sent from the website quote form. Reply to this email to contact the customer if they left an email address, or call them on the number above.</p>' +
    "</div></body></html>";
}

function leadEmailText(d) {
  return [
    ["Name", d.name], ["Phone", d.phone], ["Email", d.email], ["Postcode", d.postcode],
    ["Service", d.service], ["Property", d.property], ["Current boiler", d.boiler],
    ["Urgency", d.urgency], ["Notes", d.notes], ["Page", d.page],
  ].filter((r) => r[1]).map((r) => r[0] + ": " + r[1]).join("\n");
}

module.exports = async (req, res) => {
  res.setHeader("Cache-Control", "no-store");

  if (req.method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    return res.status(405).json({ ok: false, error: "Method not allowed. Use POST." });
  }

  const body = parseBody(req);

  // Honeypot: bots fill hidden fields. Pretend success so they don't retry.
  if (clean(body._hp)) {
    return res.status(200).json({ ok: true, mode: "ignored" });
  }

  const d = {
    name: clean(body.name, MAX.name),
    phone: clean(body.phone, MAX.phone),
    email: clean(body.email, MAX.email),
    postcode: clean(body.postcode, MAX.postcode).toUpperCase(),
    notes: clean(body.notes, MAX.notes),
    service: clean(body.service),
    property: clean(body.property),
    boiler: clean(body.boiler),
    urgency: clean(body.urgency),
    page: clean(body.page, 300),
  };

  const errors = [];
  if (d.name.length < 2) errors.push("Please enter your name.");
  if (!/^[+\d][\d\s().-]{6,}$/.test(d.phone)) errors.push("Please enter a valid phone number.");
  if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/.test(d.postcode)) errors.push("Please enter a valid UK postcode.");
  if (d.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) errors.push("Please enter a valid email address.");
  if (errors.length) {
    return res.status(400).json({ ok: false, error: errors.join(" ") });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  if (!apiKey || !to) {
    return res.status(200).json({
      ok: true,
      mode: "demo",
      message: "Enquiry received in demo mode. Set RESEND_API_KEY and ENQUIRY_TO_EMAIL to send emails.",
    });
  }

  const business = clean(body.business, 120) || "Website";
  const from = process.env.ENQUIRY_FROM_EMAIL || "Website Enquiries <onboarding@resend.dev>";
  const recipients = to.split(",").map((s) => s.trim()).filter(Boolean);

  try {
    const payload = {
      from,
      to: recipients,
      subject: "New enquiry: " + (d.service || "Website quote") + " – " + d.name + " (" + d.postcode + ")",
      html: leadEmailHtml(d, business),
      text: leadEmailText(d),
    };
    if (d.email) payload.reply_to = d.email;

    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: "Bearer " + apiKey, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      console.error("[enquiry] Resend error", r.status, data && data.message);
      return res.status(502).json({ ok: false, error: "Sorry, your enquiry could not be sent right now." });
    }
    return res.status(200).json({ ok: true, mode: "sent", id: data && data.id });
  } catch (err) {
    console.error("[enquiry] send failed", err && err.message);
    return res.status(502).json({ ok: false, error: "Sorry, your enquiry could not be sent right now." });
  }
};
