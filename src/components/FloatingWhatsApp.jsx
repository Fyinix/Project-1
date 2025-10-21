import React from 'react';
import { motion } from 'framer-motion';

const WhatsAppIcon = () => (
  <svg
    role="img"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    className="w-8 h-8"
  >
    <path d="M12.04 2.16C6.57 2.16 2.16 6.57 2.16 12.04c0 1.8.48 3.49 1.34 4.94L2.05 22l5.25-1.42c1.4.78 3.03 1.21 4.74 1.21h.01c5.46 0 9.87-4.42 9.87-9.87 0-5.46-4.41-9.87-9.87-9.87m-.01 18.11c-1.63 0-3.23-.44-4.6-1.28l-.33-.2-3.41.92.93-3.32-.22-.34c-.93-1.45-1.42-3.14-1.42-4.88 0-4.52 3.67-8.19 8.19-8.19 4.52 0 8.19 3.67 8.19 8.19 0 4.52-3.67 8.19-8.19 8.19m4.49-5.83c-.24-.12-1.42-.7-1.64-.78-.23-.08-.39-.12-.56.12-.17.23-.62.78-.76.93-.14.16-.28.18-.52.06s-1.03-.38-1.95-1.2c-.73-.64-1.22-1.43-1.36-1.67-.14-.24-.01-.37.11-.48.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42s-.56-1.34-.76-1.84c-.2-.48-.4-.42-.55-.42h-.48c-.16 0-.42.06-.64.3.22-.24-.42.36-.42.88 0 .52.64 1.2 1.36 1.92.72.72 1.43 1.32 2.88 2.04.36.18.6.28.9.45.65.35 1.23.3 1.7.18.5-.12 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.08-.12-.2-.18-.42-.3z"></path>
  </svg>
);

const FloatingWhatsApp = () => {
  return (
    <motion.a
      href="https://wa.link/lesar247shivaji"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center text-white z-50 shadow-2xl whatsapp-pulse"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contact us on WhatsApp"
    >
      <WhatsAppIcon />
    </motion.a>
  );
};

export default FloatingWhatsApp;