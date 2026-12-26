"use client";

import React from "react";
import { CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { initiatives } from "@/data/content";

const badgeStyles: Record<string, string> = {
  navy: "bg-[#1B365D] text-white",
  crimson: "bg-[#C62828] text-white",
  gold: "bg-[#C6862B] text-white",
  green: "bg-[#2E7D32] text-white",
};

export function InitiativesSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="initiatives" className="scroll-mt-40 bg-[#F3EFE7] py-12 sm:scroll-mt-36 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
            {t("Our Initiatives", "आमचे प्रमुख उपक्रम")}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
            {t(
              "Four Pillars of Grassroots Impact",
              "तळागाळातील समाजविकासाचे चार आधारस्तंभ"
            )}
          </h2>
          <p className="mt-3 text-justify text-base text-slate-600 hyphens-auto">
            {t(
              "From operating schools and digital classrooms to running TB/HIV awareness drives and women's self-help groups across Nanded district.",
              "नांदेड जिल्ह्यात शाळा व डिजिटल शिक्षणापासून ते क्षयरोग, HIV/AIDS जनजागृती आणि महिला बचत गटांपर्यंत सर्वसमावेशक कार्य."
            )}
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {initiatives.map((item) => (
            <article
              key={item.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={item.image}
                  alt={t(item.titleEn, item.titleMr)}
                  className="h-full w-full object-cover"
                />
                <span
                  className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold shadow ${
                    badgeStyles[item.color] ?? badgeStyles.navy
                  }`}
                >
                  {t(item.titleEn, item.titleMr)}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-6">
                <p className="text-justify text-sm leading-relaxed text-slate-700 hyphens-auto">
                  {t(item.summaryEn, item.summaryMr)}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {(lang === "mr" ? item.highlightsMr : item.highlightsEn).map(
                    (point, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2E7D32]" />
                        <span>{point}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
