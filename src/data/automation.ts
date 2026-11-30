/** Keyword rules for the frontend-only chatbot demo. */
export function getBotReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('menu')) {
    return 'Here is our digital menu (Demo): Wood-fired Neapolitan Pizzas, Specialty Pour-Overs & Chef Tasting Plates. Would you like to book a table?';
  }
  if (q.includes('book') || q.includes('table')) {
    return 'We have availability tonight at 7:30 PM and 8:30 PM for 4 guests! Switch to the "Booking Enquiry Flow" tab above to test instant confirmation.';
  }
  if (q.includes('offer') || q.includes('weekend')) {
    return 'Weekend Perk (Demo): Complimentary artisanal dessert for groups of 4+ who pre-book via WhatsApp before 6 PM.';
  }
  if (q.includes('location') || q.includes('timing')) {
    return 'We are located in Sector 7, Chandigarh. Open daily from 11:00 AM to 11:30 PM with valet parking.';
  }
  return 'Thanks for testing our frontend demo! In a live setup, our AI + rule-based flow would instantly share your menu, booking link, or connect a manager.';
}
