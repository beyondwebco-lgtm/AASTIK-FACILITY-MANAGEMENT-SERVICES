"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ArrowRight,
} from "lucide-react";
import { GALLERY_ITEMS } from "@/data/site";
import { Reveal } from "./MotionPrimitives";

interface GallerySectionProps {
  compact?: boolean;
}

export function GallerySection({ compact = false }: GallerySectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const items = GALLERY_ITEMS;

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#0866C6]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0866C6]">
              Service Showcase
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-tight text-[#071D3B] sm:text-4xl">
              Facility Management in Action
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Explore representative environments and service disciplines across
              residential, office and commercial spaces.
            </p>
          </div>
          {compact && (
            <Link
              href="/gallery"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-slate-200 bg-[#F4F8FC] px-5 py-3 text-sm font-bold text-[#071D3B] transition-colors hover:border-[#0866C6] hover:text-[#0866C6]"
            >
              <span>View Full Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`Inspect ${item.title} image`}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F8FC] text-left shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#071D3B]/80 via-[#071D3B]/20 to-transparent opacity-80 transition-opacity group-hover:opacity-95"
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-[#071D3B] opacity-0 shadow-sm transition-all duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="inline-block rounded-md bg-[#F59E42] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#071D3B]">
                    {item.category}
                  </span>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-white">
                    {item.title}
                  </h3>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Note: Photographs shown illustrate representative facility management
          environments and service activities.
        </p>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={items[selectedIndex].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#071D3B]/92 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#0B2547] shadow-2xl ring-1 ring-white/15"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#F59E42]">
                    {items[selectedIndex].category}
                  </p>
                  <h3 className="font-heading text-base font-bold sm:text-lg">
                    {items[selectedIndex].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close image lightbox"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="relative aspect-[4/3] max-h-[65vh] sm:max-h-[70vh] w-full bg-[#071D3B]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={items[selectedIndex].id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={items[selectedIndex].image}
                      alt={items[selectedIndex].alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 896px"
                      className="object-contain"
                    />
                  </motion.div>
                </AnimatePresence>

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="hidden sm:flex absolute left-3 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-[#071D3B]/80 text-white ring-1 ring-white/20 transition-all duration-200 hover:bg-[#0866C6] hover:scale-105"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="hidden sm:flex absolute right-3 top-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full bg-[#071D3B]/80 text-white ring-1 ring-white/20 transition-all duration-200 hover:bg-[#0866C6] hover:scale-105"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3.5 text-xs text-slate-300 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <p className="leading-relaxed">{items[selectedIndex].caption}</p>
                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="flex items-center gap-2 sm:hidden">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous image"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next image"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white hover:bg-white/20"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                  <span className="shrink-0 font-semibold text-white">
                    {selectedIndex + 1} / {items.length}
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
