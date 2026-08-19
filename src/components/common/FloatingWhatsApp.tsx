import React, { useState } from 'react';
import { MessageCircle, X, Sparkles } from 'lucide-react';

interface FloatingWhatsAppProps {
  phoneNumber?: string;
  defaultMessage?: string;
}

export function FloatingWhatsApp({
  phoneNumber = '2348067978367',
  defaultMessage = 'Hello Accessories by Rose, I would like to inquire about your luxury jewelry collections.'
}: FloatingWhatsAppProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(true);

  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMsg}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-center group select-none">
      {/* Interactive Tooltip Card */}
      {showTooltip && (
        <div 
          className={`hidden sm:flex items-center gap-3 mr-3 bg-[#111111]/95 text-[#F5F5F0] px-4 py-2.5 rounded-2xl border border-[#C5A059]/40 shadow-2xl backdrop-blur-md transition-all duration-300 transform ${
            isHovered ? 'opacity-100 translate-x-0 scale-100' : 'opacity-90 translate-x-1'
          }`}
        >
          <div className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          <div className="text-left">
            <p className="text-[11px] font-semibold text-[#F5F5F0] flex items-center gap-1">
              <span>Rose VIP Concierge</span>
              <Sparkles className="w-2.5 h-2.5 text-[#C5A059]" />
            </p>
            <p className="text-[10px] text-stone-400">Direct Chat on WhatsApp</p>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              setShowTooltip(false);
            }}
            aria-label="Dismiss message preview"
            className="text-stone-500 hover:text-stone-300 ml-1 p-0.5"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Action Button with Official WhatsApp Icon */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Accessories by Rose Concierge"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-2xl hover:bg-[#20ba59] hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40 group"
      >
        {/* Pulsing Aura Rings */}
        <span className="absolute -inset-1.5 rounded-full bg-[#25D366]/30 animate-ping opacity-60 pointer-events-none" />
        <span className="absolute inset-0 rounded-full border border-white/20 pointer-events-none" />

        {/* WhatsApp Brand SVG Logo */}
        <svg 
          className="w-7 h-7 fill-white transform transition-transform group-hover:rotate-6" 
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12.031 2C6.516 2 2.031 6.484 2.031 12C2.031 13.805 2.516 15.492 3.359 16.969L2 22L7.172 20.656C8.609 21.469 10.266 21.938 12.031 21.938C17.547 21.938 22.031 17.453 22.031 12C22.031 6.484 17.547 2 12.031 2ZM12.031 20.25C10.453 20.25 8.969 19.812 7.688 19.062L7.391 18.891L4.328 19.688L5.141 16.703L4.953 16.406C4.125 15.094 3.688 13.578 3.688 12C3.688 7.406 7.438 3.656 12.031 3.656C16.625 3.656 20.375 7.406 20.375 12C20.375 16.594 16.625 20.25 12.031 20.25ZM16.609 14.625C16.359 14.5 15.141 13.906 14.906 13.828C14.688 13.734 14.531 13.688 14.375 13.938C14.219 14.188 13.766 14.719 13.625 14.875C13.484 15.031 13.344 15.047 13.094 14.922C12.844 14.797 12.031 14.531 11.078 13.688C10.328 13.016 9.828 12.188 9.688 11.938C9.547 11.688 9.672 11.547 9.8 11.422C9.906 11.312 10.047 11.141 10.172 10.984C10.297 10.828 10.344 10.719 10.422 10.562C10.5 10.406 10.453 10.266 10.391 10.141C10.328 10.016 9.859 8.844 9.656 8.359C9.469 7.891 9.266 7.953 9.125 7.938L8.672 7.938C8.516 7.938 8.266 8 8.047 8.234C7.828 8.469 7.219 9.047 7.219 10.219C7.219 11.391 8.078 12.516 8.203 12.672C8.328 12.828 9.891 15.25 12.281 16.281C12.844 16.531 13.281 16.688 13.625 16.797C14.359 17.031 15.016 17 15.547 16.922C16.141 16.828 17.359 16.172 17.609 15.469C17.859 14.766 17.859 14.172 17.781 14.047C17.719 13.938 17.562 13.875 16.609 14.625Z"/>
        </svg>

        {/* Live Online Badge Indicator */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 rounded-full bg-[#10B981] border-2 border-[#0A0A0A]" />
      </a>
    </div>
  );
}
