export function generateBookingReference() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

  return `FSP-${Array.from({ length: 6 }, () =>
    characters.charAt(Math.floor(Math.random() * characters.length)),
  ).join("")}`;
}
