"use client";

import { motion } from "framer-motion";
import { getWhatsAppUrl, whatsappMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { EASE } from "@/lib/utils";

/** WhatsApp button fixed to the bottom-right corner on every page. */
export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={getWhatsAppUrl(whatsappMessages.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      initial={{ opacity: 0, scale: 0.6, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: 1.6 }}
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-8 sm:right-8"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 whitespace-nowrap bg-ink px-4 py-2.5 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white opacity-0 shadow-xl transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat with a designer
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.6)] transition-transform duration-500 group-hover:scale-105 sm:h-[60px] sm:w-[60px]">
        <span aria-hidden="true" className="animate-wa-pulse absolute inset-0 rounded-full bg-[#25D366]" />
        <WhatsAppIcon size={28} className="relative" />
      </span>
    </motion.a>
  );
}
