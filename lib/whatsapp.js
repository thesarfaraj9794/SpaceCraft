import { siteConfig } from "@/config/site";

/** Builds a wa.me link to the business number with an optional pre-filled message. */
export function getWhatsAppUrl(message = "") {
  const number = String(siteConfig.whatsappNumber).replace(/\D/g, "");
  const base = `https://wa.me/${number}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const whatsappMessages = {
  general: `Hello ${siteConfig.name}, I would like to discuss an interior design project.`,
  consultation: `Hello ${siteConfig.name}, I would like to book a design consultation.`,
  visualization: `Hello ${siteConfig.name}, I would like to request a 3D design consultation for my space.`,
  service: (title) => `Hello ${siteConfig.name}, I am interested in your ${title} service. Could you share more details?`,
  project: (title) =>
    `Hello ${siteConfig.name}, I saw the "${title}" project on your website and would like to discuss a similar design for my space.`,
};

export function formatDate(isoDate) {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return date.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Formats submitted booking form values into a clear WhatsApp message. */
export function formatBookingMessage(values) {
  const phone = `${values.countryCode} ${values.whatsapp}`.trim();
  const lines = [
    `*New Consultation Request – ${siteConfig.name}*`,
    "",
    `*Full Name:* ${values.fullName}`,
    `*WhatsApp:* ${phone}`,
    `*Email:* ${values.email}`,
    "",
    `*Service Required:* ${values.service}`,
    `*Property Type:* ${values.propertyType}`,
    `*Project Location:* ${values.location}`,
    `*Estimated Budget:* ${values.budget}`,
    "",
    ...(values.meeting ? [`*Consultation:* ${values.meeting}`] : []),
    `*Preferred Date:* ${formatDate(values.date)}`,
    `*Preferred Time:* ${values.time}`,
  ];
  if (values.details?.trim()) {
    lines.push("", "*Project Details:*", values.details.trim());
  }
  lines.push("", "Sent from the website consultation form.");
  return lines.join("\n");
}

/** Formats the short contact form into a WhatsApp message. */
export function formatContactMessage(values) {
  const lines = [
    `*Website Enquiry – ${siteConfig.name}*`,
    "",
    `*Name:* ${values.name}`,
    `*Email:* ${values.email}`,
  ];
  if (values.phone?.trim()) lines.push(`*Phone:* ${values.phone.trim()}`);
  lines.push("", "*Message:*", values.message.trim());
  return lines.join("\n");
}

/**
 * Opens WhatsApp in a new tab. If the browser blocks the new tab,
 * the current tab is redirected to WhatsApp instead.
 */
export function openWhatsApp(url) {
  const win = window.open(url, "_blank");
  if (win) {
    win.opener = null;
  } else {
    window.location.href = url;
  }
}
