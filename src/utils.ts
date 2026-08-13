export const PRIMARY_CALL_NUMBER = '919625333109'; // +91 96253 33109
export const SECONDARY_CALL_NUMBER = '919599581651'; // +91 95995 81651
export const WHATSAPP_NUMBER = PRIMARY_CALL_NUMBER;

export function getGenericWhatsAppURL(): string {
  const text = encodeURIComponent(
    'Hello Shistha Adventures & Travels,\n\nI would like to know more about your travel services and available packages.'
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function getVehicleWhatsAppURL(vehicleName: string): string {
  const message = `Hello Shistha Adventures & Travels,

I am interested in booking the ${vehicleName}.

Travel Date: 
Pickup Location: 
Drop Location: 
Number of Travellers: 

Please share the quotation and availability.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getDestinationWhatsAppURL(destName: string, state: string, duration: string): string {
  const text = encodeURIComponent(
    `Hello Shistha Adventures & Travels,\n\nI am interested in inquiring about the "${destName} (${state})" tour package for ${duration}.\n\nPlease share the detailed itinerary and pricing.`
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export interface BookingDetails {
  name: string;
  phone: string;
  destination: string;
  date: string;
  vehicle: string;
  travelers: string;
  requirements: string;
}

export function getFormWhatsAppURL(details: BookingDetails): string {
  const message = `Hello Shistha Adventures & Travels,

Name: ${details.name || 'Not Specified'}
Phone: ${details.phone || 'Not Specified'}
Destination: ${details.destination || 'Not Specified'}
Travel Date: ${details.date || 'Not Specified'}
Vehicle Required: ${details.vehicle || 'Not Specified'}
Travelers: ${details.travelers || 'Not Specified'}
Requirements: ${details.requirements || 'None'}

Please share quotation and availability.`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
export function triggerCall(): void {
  window.location.href = `tel:+${PRIMARY_CALL_NUMBER}`;
}
