export const PAKISTANI_MOBILE_PATTERN = String.raw`(?:[+]92 ?3[0-9]{2}|03[0-9]{2}) ?[0-9]{7}`;

const pakistaniMobile = new RegExp(`^${PAKISTANI_MOBILE_PATTERN}$`);

export function isPakistaniMobile(value) {
  return typeof value === "string" && pakistaniMobile.test(value);
}

export const PAKISTANI_MOBILE_ERROR = "Enter a valid mobile number starting with +92 or 03.";
