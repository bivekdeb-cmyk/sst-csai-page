export const COUNTRIES = [
  { iso: "IN", name: "India", dial: "+91", flag: "🇮🇳", mask: "##### #####", max: 10 },
  { iso: "NP", name: "Nepal", dial: "+977", flag: "🇳🇵", mask: "### ### ####", max: 10 },
];

const EMAIL =
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
const REQUIRED = "Email and mobile number are required";

export function maskDigits(digits, mask) {
  let out = "";
  let i = 0;
  for (const ch of mask) {
    if (i >= digits.length) break;
    out += ch === "#" ? digits[i++] : ch;
  }
  return out;
}

export function validateDetails({ email, digits, country, gradYear, years }) {
  const errors = {};
  const trimmed = email.trim();
  if (!trimmed) errors.email = REQUIRED;
  else if (!EMAIL.test(trimmed) || trimmed.includes("*")) errors.email = "Enter a valid email id (Ex: example@test.com)";
  if (!digits) errors.phone = REQUIRED;
  else if (digits.length !== 10) errors.phone = "Please enter a valid 10-digit mobile number";
  else if (country.dial === "+91" && !/^[6-9]\d{9}$/.test(digits)) errors.phone = "Please enter a valid mobile number";
  if (years && !years.includes(gradYear)) errors.gradYear = "Graduation year is required";
  return errors;
}
