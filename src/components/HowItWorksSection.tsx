"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PhoneCall, ClipboardList, FileText, CheckCircle2 } from "lucide-react";
import { HOW_IT_WORKS, type ProcessStep } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

function StepIcon({ icon }: { icon: ProcessStep["icon"] }) {
  const props = { className: "h-6 w-6", "aria-hidden": true as const };
  switch (icon) {
    case "phoneCall":
      return <PhoneCall {...props} />;
    case "clipboardList":
      return <ClipboardList {...props} />;
    case "fileText":
      return <FileText {...props} />;
    case "checkCircle2":
      return <CheckCircle2 {...props} />;
  }
}

export function HowItWorksSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="bg-[#F4F8FC] py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
            How It Works
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
            Simple, Transparent Enquiry Process
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            From your initial enquiry to coordinated service delivery, getting
            started takes four straightforward steps.
          </p>
        </Reveal>

        {/* Timeline Grid: Vertical on mobile, Horizontal on desktop with connecting line */}
        <div className="relative mt-14">
          {/* Desktop Connecting Line */}
          <div
            className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#0866C6]/25 via-[#159CE4]/60 to-[#F59E42]/60"
            aria-hidden="true"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {HOW_IT_WORKS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-row items-start gap-4 sm:gap-5 lg:flex-col lg:items-center lg:text-center"
              >
                {/* Mobile Vertical Line */}
                {idx < HOW_IT_WORKS.length - 1 && (
                  <div
                    className="absolute left-7 top-16 bottom-[-2rem] w-0.5 bg-[#0866C6]/20 lg:hidden"
                    aria-hidden="true"
                  />
                )}

                {/* Animated Icon Node */}
                <motion.div
                  whileHover={prefersReduced ? undefined : { scale: 1.07 }}
                  className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-[#159CE4]/30 bg-white text-[#0866C6] shadow-md shadow-slate-900/5 lg:h-22 lg:w-22 lg:rounded-3xl"
                >
                  <StepIcon icon={item.icon} />
                  <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#F59E42] text-[11px] font-extrabold text-[#071D3B] shadow-xs">
                    {item.step}
                  </span>
                </motion.div>

                <div className="flex-1 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs lg:mt-4 lg:w-full">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0866C6]">
                    Step {item.step}
                  </p>
                  <h3 className="mt-1 font-heading text-lg font-bold text-[#071D3B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
