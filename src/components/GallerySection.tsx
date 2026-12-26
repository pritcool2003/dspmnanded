"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import galleryData from "@/data/galleryData.json";

const categories = [
  { id: "all", en: "All", mr: "सर्व" },
  { id: "schools", en: "Schools & Smart Classrooms", mr: "शाळा व डिजिटल शिक्षण" },
  { id: "health", en: "Health, TB & AIDS", mr: "आरोग्य, क्षयरोग व एड्स" },
  { id: "government", en: "Govt Letters", mr: "शासकीय पत्रे" },
  { id: "press", en: "Press Coverage", mr: "वृत्तपत्र प्रसिद्धी" },
  { id: "community", en: "Community & Folk Arts", mr: "लोककला व समाजोपयोगी" },
];

export function GallerySection() {
  const { t } = useLanguage();
  const [activeCat, setActiveCat] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCat === "all") return galleryData;
    return galleryData.filter((item) => item.category === activeCat);
  }, [activeCat]);

  const visible = showAll ? filtered : filtered.slice(0, 9);

  const prevLightbox = useCallback(() => {
    setLightboxIdx((idx) =>
      idx === null ? null : (idx - 1 + visible.length) % visible.length
    );
  }, [visible.length]);

  const nextLightbox = useCallback(() => {
    setLightboxIdx((idx) => (idx === null ? null : (idx + 1) % visible.length));
  }, [visible.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowLeft") prevLightbox();
      if (e.key === "ArrowRight") nextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, prevLightbox, nextLightbox]);

  return (
    <section id="gallery" className="scroll-mt-40 bg-[#F3EFE7] py-12 sm:scroll-mt-36 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
              {t("Media & Field Archive", "छायाचित्र व वृत्तपत्र संग्रह")}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
              {t("Moments from the Field", "उपक्रमांची झलक")}
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Images className="h-4 w-4 text-[#1B365D]" />
            <span>
              {filtered.length} {t("items", "छायाचित्रे")}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCat(cat.id);
                setShowAll(false);
                setLightboxIdx(null);
              }}
              className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                activeCat === cat.id
                  ? "bg-[#1B365D] text-white shadow-sm"
                  : "border border-stone-300 bg-white text-slate-700 hover:border-[#1B365D]"
              }`}
            >
              {t(cat.en, cat.mr)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, idx) => {
            const isDoc = item.category === "press" || item.category === "government";
            return (
              <button
                key={item.src}
                onClick={() => setLightboxIdx(idx)}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white text-left shadow-sm transition hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  <img
                    src={item.src}
                    alt={t(item.titleEn, item.titleMr)}
                    loading="lazy"
                    className={`h-full w-full transition duration-300 group-hover:scale-105 ${
                      isDoc ? "object-contain p-2" : "object-cover object-top"
                    }`}
                  />
                </div>
                <div className="p-4">
                  <p className="line-clamp-2 text-sm font-semibold text-slate-800">
                    {t(item.titleEn, item.titleMr)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length > 9 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="rounded-full border border-[#1B365D] px-6 py-2.5 text-sm font-bold text-[#1B365D] transition hover:bg-[#1B365D] hover:text-white"
            >
              {showAll
                ? t("Show Fewer", "कमी पहा")
                : t(`View All (${filtered.length})`, `सर्व पहा (${filtered.length})`)}
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal with Keyboard & Arrow Navigation */}
      {lightboxIdx !== null && visible[lightboxIdx] && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-white p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIdx(null)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/65 p-2 text-white transition hover:bg-black"
            >
              <X className="h-5 w-5" />
            </button>

            {visible.length > 1 && (
              <>
                <button
                  onClick={prevLightbox}
                  aria-label="Previous image"
                  className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/65 p-1.5 text-white transition hover:bg-black sm:left-4 sm:p-2"
                >
                  <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
                <button
                  onClick={nextLightbox}
                  aria-label="Next image"
                  className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full bg-black/65 p-1.5 text-white transition hover:bg-black sm:right-4 sm:p-2"
                >
                  <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                </button>
              </>
            )}

            <img
              src={visible[lightboxIdx].src}
              alt={t(visible[lightboxIdx].titleEn, visible[lightboxIdx].titleMr)}
              className="max-h-[75vh] w-full rounded-xl bg-stone-50 object-contain"
            />
            <div className="flex items-center justify-between gap-4 px-3 py-3">
              <p className="text-sm font-semibold text-slate-800">
                {t(visible[lightboxIdx].titleEn, visible[lightboxIdx].titleMr)}
              </p>
              <span className="shrink-0 text-xs font-medium text-slate-500">
                {lightboxIdx + 1} / {visible.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
