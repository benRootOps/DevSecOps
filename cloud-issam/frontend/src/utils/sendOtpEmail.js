import emailjs from "@emailjs/browser";
import { getGreeting } from "./greeting";

// Remplace par ton Service ID et Template ID créés pour CLOUD ISSAM
const SERVICE_ID = "service_agd3g1c";
const TEMPLATE_ID = "template_l6fe2s5";
const PUBLIC_KEY = "xdfZm5dY4lEwzjD3B"; // même compte EmailJS que tes autres projets

export const sendOtpEmail = async (email, prenom, code) => {
  try {
    const params = {
      greeting: getGreeting(),
      name: prenom,
      passcode: code,
      email: email,
    };

    console.log("Tentative d'envoi email vers:", email);

    await emailjs.send(SERVICE_ID, TEMPLATE_ID, params, PUBLIC_KEY);

    return { success: true };
  } catch (error) {
    console.error("Erreur envoi email OTP:", error);
    return { success: false, error };
  }
};
