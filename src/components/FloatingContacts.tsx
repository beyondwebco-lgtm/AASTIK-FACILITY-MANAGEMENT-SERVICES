"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export function FloatingContacts() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      {/* Desktop / Tablet Floating Action Buttons */}
      <div
        className="fixed bottom-6 right-5 z-30 hidden sm:flex flex-col items-end gap-3"
        aria-label="Quick contact actions"
      >
        <motion.a
          href={SITE_CONFIG.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire on WhatsApp"
          whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#16A34A] text-white shadow-lg shadow-emerald-950/25 ring-2 ring-white transition-colors hover:bg-[#15803D]"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </motion.a>

        <motion.a
          href={SITE_CONFIG.phoneHref}
          aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
          whileHover={prefersReduced ? undefined : { scale: 1.06, y: -2 }}
          whileTap={prefersReduced ? undefined : { scale: 0.97 }}
          className="group flex h-13 w-13 items-center justify-center rounded-full bg-[#0866C6] text-white shadow-lg shadow-blue-950/25 ring-2 ring-white transition-colors hover:bg-[#071D3B]"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
        </motion.a>
      </div>

      {/* Mobile Fixed Bottom Action Bar */}
      <motion.div
        initial={prefersReduced ? false : { y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-8px_rgba(7,29,59,0.16)] backdrop-blur-md sm:hidden"
        aria-label="Mobile quick contact bar"
      >
        <div className="mx-auto grid max-w-md grid-cols-2 gap-2.5">
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0866C6] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-transform active:scale-[0.98]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <a
            href={SITE_CONFIG.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#16A34A] px-4 py-2.5 text-sm font-bold text-white shadow-xs transition-transform active:scale-[0.98]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </motion.div>
    </>
  );
}
