import React from "react";
import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  const phoneNumber = "+919100000000"; // Replaceable default
  const message = encodeURIComponent("Hello Pranusri Store! I am browsing your website and want to inquire about your products.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      id="whatsapp-floating-btn"
      href={whatsappUrl}
      target="_blank"
      rel="no-referrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 group focus:outline-none focus:ring-4 focus:ring-green-300 pointer-events-auto"
      title="Chat with us on WhatsApp"
    >
      {/* Ripple Animation */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping -z-10 group-hover:block" />
      
      <MessageCircle size={24} className="fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-out whitespace-nowrap font-medium text-sm ml-0 group-hover:ml-2">
        Chat with Us
      </span>
    </a>
  );
}
