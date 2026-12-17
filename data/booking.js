import { services } from "./services";

export const countryCodes = [
  { code: "+971", country: "UAE" },
  { code: "+966", country: "Saudi Arabia" },
  { code: "+974", country: "Qatar" },
  { code: "+965", country: "Kuwait" },
  { code: "+973", country: "Bahrain" },
  { code: "+968", country: "Oman" },
  { code: "+20", country: "Egypt" },
  { code: "+91", country: "India" },
  { code: "+92", country: "Pakistan" },
  { code: "+44", country: "United Kingdom" },
  { code: "+1", country: "USA / Canada" },
  { code: "+33", country: "France" },
  { code: "+49", country: "Germany" },
  { code: "+39", country: "Italy" },
  { code: "+7", country: "Russia" },
  { code: "+86", country: "China" },
  { code: "+61", country: "Australia" },
];

export const serviceOptions = [
  ...services.map((s) => s.title),
  "3D Design & Visualization",
  "Other / Not Sure Yet",
];

export const propertyTypes = [
  "Apartment",
  "Penthouse",
  "Villa",
  "Townhouse",
  "Office",
  "Retail",
  "Restaurant / Café",
  "Hotel / Hospitality",
  "Other",
];

export const budgetRanges = [
  "Below AED 100,000",
  "AED 100,000 – 250,000",
  "AED 250,000 – 500,000",
  "AED 500,000 – 1,000,000",
  "AED 1,000,000 – 2,500,000",
  "Above AED 2,500,000",
  "Not decided yet",
];

export const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
];

/** Where the consultation takes place (mirrors the copy in the Booking section). */
export const meetingOptions = [
  { id: "property", label: "At my property", text: "We visit and assess your space" },
  { id: "studio", label: "At the studio", text: "Explore materials and samples" },
  { id: "online", label: "Online video call", text: "Meet from anywhere" },
];

/**
 * Opening hours used by the date picker. Index = day of week (0 = Sunday).
 * `lastSlot` is the latest bookable time; null means by appointment only.
 */
export const bookingHours = {
  0: { lastSlot: null, note: "By appointment" },
  6: { lastSlot: "4:00 PM", note: "10 AM – 5 PM" },
};

/** Steps of the booking wizard and the fields each one validates. */
export const bookingSteps = [
  { id: "project", title: "Your Project", fields: ["service", "propertyType"] },
  { id: "details", title: "Space & Budget", fields: ["location", "budget", "details"] },
  { id: "schedule", title: "Date & Time", fields: ["meeting", "date", "time"] },
  { id: "contact", title: "Your Details", fields: ["fullName", "countryCode", "whatsapp", "email"] },
];
