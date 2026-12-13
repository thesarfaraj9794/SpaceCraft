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
