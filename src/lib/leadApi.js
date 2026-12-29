// The live page posts to Scaler's OTP and lead endpoints. This local copy has no backend, so every
// request fails and the form shows the live page's own "unable to process" message.
// Replace the body with the real call to connect it: payload is
// { form, email, phoneNumber, countryCode, whatsappConsent, gradYear, captchaToken }.
export async function requestOtp(_payload) {
  throw new Error("Lead API is not connected in the local build");
}
export const REQUEST_FAILED = "We are unable to process your request right now, please try again in sometime.";
