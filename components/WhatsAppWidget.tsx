import React from 'react';

const WhatsAppWidget: React.FC = () => {
  return (
    <a
      href="https://wa.me/256772653789?text=Hello%20Pearl%20Gold%20Hub%2C%20I%20would%20like%20to%20inquire%20about%20your%20services."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-[60] flex items-center group"
      aria-label="Chat on WhatsApp"
    >
      <span className="hidden md:inline-flex items-center bg-[#0D0D0D] text-white border border-white/15 px-3.5 h-12 font-mono text-[10px] uppercase tracking-[0.14em] opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 pointer-events-none whitespace-nowrap">
        Chat with us
      </span>
      <span className="w-12 h-12 bg-[#25D366] hover:bg-[#1FB858] text-white flex items-center justify-center border border-black/15 transition-colors duration-200">
        <i className="ph-fill ph-whatsapp-logo text-2xl"></i>
      </span>
    </a>
  );
};

export default WhatsAppWidget;