// src/components/WhatsAppButton.js
import React from "react";
import "./WhatsAppButton.css";

const WhatsAppButton = ({ link, label = "Join our WhatsApp" }) => {
  // link: the full invite URL or wa.me URL, required
  if (!link) return null;

  return (
    <a
      className="whatsapp-button"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
    >
      {/* simple inline SVG WhatsApp icon */}
      <svg className="whatsapp-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="20" height="20" role="img" aria-hidden="true">
        <path fill="currentColor" d="M20.5 3.5A11.45 11.45 0 0 0 12 1C6.48 1 2 5.48 2 11a10.9 10.9 0 0 0 1.42 5.22L2 23l6.06-1.6A10.9 10.9 0 0 0 12 22c5.52 0 9.99-4.48 9.99-10 0-1.89-.52-3.66-1.49-5.2l-.0-.3zM12 20c-.9 0-1.79-.12-2.63-.36l-.49-.15L5 19l1.6-3.63-.16-.5A8.9 8.9 0 0 1 3 11c0-4.97 4.03-9 9-9 2.4 0 4.64.93 6.31 2.6A8.95 8.95 0 0 1 21 11c0 4.97-4.03 9-9 9zm4.3-7.1c-.12-.06-.7-.34-.8-.37-.1-.03-.18-.05-.25.05-.07.11-.29.37-.36.45-.07.08-.14.09-.26.03-.12-.06-.5-.18-.95-.58-.35-.31-.6-.69-.67-.81-.07-.12-.01-.18.05-.24.06-.06.12-.14.18-.22.06-.08.08-.15.12-.25.04-.11 0-.2-.03-.27-.03-.07-.25-.6-.34-.82-.09-.21-.18-.18-.25-.18-.06 0-.14 0-.22 0-.08 0-.21.03-.32.15-.11.12-.43.41-.43 1 0 .59.44 1.17.5 1.26.06.09.8 1.2 1.94 1.9 1.35.81 2.18.86 2.49.76.31-.1 1-.37 1.14-.73.14-.36.14-.66.1-.73-.04-.07-.12-.11-.24-.17z" />
      </svg>
      <span className="whatsapp-text">{label}</span>
    </a>
  );
};

export default WhatsAppButton;
