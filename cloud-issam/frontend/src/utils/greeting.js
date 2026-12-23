
export function getGreeting() {
  const heure = new Date().getHours();

  if (heure >= 5 && heure < 12) {
    return "Bonjour";
  } else if (heure >= 12 && heure < 18) {
    return "Bonne après-midi";
  } else {
    return "Bonsoir";
  }
}