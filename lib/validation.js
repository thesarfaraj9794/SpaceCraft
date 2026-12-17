const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const isEmail = (value) => EMAIL_RE.test(String(value).trim());

/** Local part of a phone number: digits only, leading zero removed. */
export const normalizeLocalNumber = (value) => String(value).replace(/\D/g, "").replace(/^0+/, "");

export function isValidPhone(countryCode, value) {
  const digits = normalizeLocalNumber(value);
  if (countryCode === "+971") return /^\d{8,9}$/.test(digits);
  return /^\d{6,14}$/.test(digits);
}

/** Today's date in the visitor's local time as YYYY-MM-DD. */
export function todayISO() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export function validateBooking(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!values.whatsapp.trim()) {
    errors.whatsapp = "Please enter your WhatsApp number.";
  } else if (!isValidPhone(values.countryCode, values.whatsapp)) {
    errors.whatsapp =
      values.countryCode === "+971"
        ? "Enter a valid UAE number, e.g. 50 123 4567."
        : "Please enter a valid phone number.";
  }
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.service) errors.service = "Please select a service.";
  if (!values.propertyType) errors.propertyType = "Please select a property type.";
  if (!values.location.trim()) errors.location = "Please enter the project location.";
  if (!values.budget) errors.budget = "Please select an estimated budget.";
  if (!values.date) {
    errors.date = "Please choose a preferred date.";
  } else if (values.date < todayISO()) {
    errors.date = "Please choose today or a future date.";
  }
  if (!values.time) errors.time = "Please choose a preferred time.";
  if (!values.meeting) errors.meeting = "Please choose where we should meet.";
  if (values.details.length > 1500) errors.details = "Please keep details under 1,500 characters.";
  return errors;
}

export function validateContact(values) {
  const errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!isEmail(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.phone.trim() && !/^\+?[\d\s()-]{7,20}$/.test(values.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = "Please tell us a little more (at least 10 characters).";
  }
  return errors;
}
