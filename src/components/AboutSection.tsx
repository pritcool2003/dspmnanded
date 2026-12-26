"use client";

import React from "react";
import { Calendar, Award, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { historyNarrative, timelineMilestones } from "@/data/content";
import { siteConfig } from "@/data/siteConfig";

export function AboutSection() {
  const { lang, t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-40 bg-white py-12 sm:scroll-mt-36 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Historical Narrative */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
              {t("About Us • Since 1986", "संस्थेविषयी • १९८६ पासून")}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
              {t(historyNarrative.titleEn, historyNarrative.titleMr)}
            </h2>
            <div className="mt-6 space-y-4 text-justify text-base leading-relaxed text-slate-700 hyphens-auto">
              {(lang === "mr"
                ? historyNarrative.paragraphsMr
                : historyNarrative.paragraphsEn
              ).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Founder Tribute Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-amber-200 bg-[#FEF6E6]/60 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C6862B]">
                <Award className="h-4 w-4" />
                <span>{t("Tribute to Our Founder", "संस्थापकांना अभिवादन")}</span>
              </div>
              <h3 className="mt-2 text-xl font-bold text-[#1B365D]">
                {t(siteConfig.founderEn, siteConfig.founderMr)}
              </h3>
              <p className="mt-3 text-justify text-sm leading-relaxed text-slate-700 hyphens-auto">
                {t(
                  "Inspired by selfless social service, Late Shri Gangadharrao Mahagave laid the foundation of the Mandal in 1986. His pioneering work included repairing village schools, building community halls, organizing rural youth, and forming women's self-help groups for economic independence.",
                  "निःस्वार्थ समाजसेवेच्या प्रेरणेतून कै. श्री गंगाधरराव महागावे यांनी १९८६ मध्ये संस्थेची स्थापना केली. गावातील शाळांची दुरुस्ती, समाज मंदिरांचे बांधकाम, ग्रामीण युवकांना मार्गदर्शन आणि महिला बचत गटांच्या माध्यमातून त्यांनी भरीव कार्य उभे केले."
                )}
              </p>
              <div className="mt-4 overflow-hidden rounded-xl border border-amber-200 bg-white">
                <img
                  src="/images/gallery/press-prajavani-founder-2014.jpg"
                  alt={t("Prajavani press tribute to founder", "संस्थापक कै. महागावे यांच्या कार्यावरील प्रजावाणी लेख")}
                  className="max-h-72 w-full bg-stone-50 object-contain p-1.5"
                />
                <p className="px-3 py-2 text-xs text-slate-600">
                  {t(
                    "Prajavani Press Feature honoring Late Gangadharrao Mahagave's educational legacy",
                    "कै. गंगाधरराव महागावे यांच्या शैक्षणिक कार्याचा प्रजावाणी वृत्तपत्रातील गौरव"
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Timeline */}
        <div className="mt-16">
          <div className="flex items-center gap-2 text-sm font-bold text-[#1B365D]">
            <Calendar className="h-5 w-5 text-[#C6862B]" />
            <h3>{t("Milestones (1986 – 2026)", "महत्त्वाचे टप्पे (१९८६ – २०२६)")}</h3>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {timelineMilestones.map((m) => (
              <div
                key={m.year}
                className="relative rounded-xl border border-slate-200 bg-[#FAF8F4] p-5 transition hover:border-[#1B365D]/40 hover:shadow-md"
              >
                <span className="inline-block rounded-full bg-[#1B365D] px-3 py-1 text-xs font-bold text-white">
                  {m.year}
                </span>
                <h4 className="mt-3 text-base font-bold text-[#1B365D]">
                  {t(m.titleEn, m.titleMr)}
                </h4>
                <p className="mt-2 text-justify text-sm leading-relaxed text-slate-600 hyphens-auto">
                  {t(m.descEn, m.descMr)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Trustees & Office Bearers */}
        <div className="mt-16 rounded-2xl border border-slate-200 bg-[#F3EFE7] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Users className="h-5 w-5 text-[#1B365D]" />
              <h3 className="text-xl font-bold text-[#1B365D]">
                {t("Office Bearers & Trustees", "कार्यकारी मंडळ व विश्वस्त")}
              </h3>
            </div>
            <a
              href="/compliance/Trustees_Office_Bearers_List.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#1B365D] underline hover:text-[#C6862B]"
            >
              {t("View Official Trustees List (PDF)", "अधिकृत विश्वस्त यादी पहा (PDF)")}
            </a>
          </div>

          <p className="mt-4 text-right text-[11px] font-medium text-slate-500 sm:hidden">
            {t("Swipe table →", "पुढे सरकवा →")}
          </p>
          <div className="mt-2 overflow-x-auto sm:mt-6">
            <table className="w-full min-w-[540px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-300 bg-white text-xs font-bold uppercase text-slate-600">
                  <th className="px-4 py-3">{t("Sr. No.", "अ.क्र.")}</th>
                  <th className="px-4 py-3">{t("Name of Trustee", "विश्वस्तांचे नाव")}</th>
                  <th className="px-4 py-3">{t("Designation", "पदनाम")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {siteConfig.trustees.map((tr) => (
                  <tr key={tr.sr} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-medium text-slate-500">{tr.sr}</td>
                    <td className="px-4 py-3 font-semibold text-slate-800">
                      {t(tr.nameEn, tr.nameMr)}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-block whitespace-nowrap rounded-full bg-[#1B365D]/10 px-3 py-0.5 text-xs font-semibold text-[#1B365D]">
                        {t(tr.roleEn, tr.roleMr)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
