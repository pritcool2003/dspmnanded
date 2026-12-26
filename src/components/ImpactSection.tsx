"use client";

import React from "react";
import { BarChart3, FileDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { annualReports, yearlyMetrics } from "@/data/content";

export function ImpactSection() {
  const { t } = useLanguage();

  return (
    <section id="impact" className="scroll-mt-40 bg-white py-12 sm:scroll-mt-36 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
            {t("Impact & Accountability", "प्रभाव व वार्षिक अहवाल")}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
            {t(
              "Multi-Year Outreach (2023–2026)",
              "तीन वर्षांचा कार्यप्रभाव (२०२३–२०२६)"
            )}
          </h2>
          <p className="mt-3 text-justify text-base text-slate-600 hyphens-auto">
            {t(
              "Verified beneficiary metrics from our Annual Activity Reports across Nanded district.",
              "नांदेड जिल्ह्यातील आमच्या वार्षिक कार्य अहवालांमधील प्रमाणित आकडेवारी."
            )}
          </p>
        </div>

        {/* Comparison Table */}
        <p className="mt-8 text-right text-[11px] font-medium text-slate-500 sm:hidden">
          {t("Swipe table →", "पुढे सरकवा →")}
        </p>
        <div className="mt-2 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm sm:mt-10">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="bg-[#1B365D] text-white">
                <th className="px-5 py-4 font-bold">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4 w-4 text-amber-400" />
                    <span>{t("Programme / Outreach Metric", "उपक्रम / लाभार्थी तपशील")}</span>
                  </div>
                </th>
                <th className="px-5 py-4 text-center font-bold">2023–24</th>
                <th className="px-5 py-4 text-center font-bold">2024–25</th>
                <th className="px-5 py-4 text-center font-bold text-amber-300">2025–26</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {yearlyMetrics.map((row) => (
                <tr key={row.metricEn} className="hover:bg-slate-50">
                  <td className="px-5 py-3.5 font-medium text-slate-800">
                    {t(row.metricEn, row.metricMr)}
                  </td>
                  <td className="px-5 py-3.5 text-center text-slate-600">{row.y23}</td>
                  <td className="px-5 py-3.5 text-center text-slate-600">{row.y24}</td>
                  <td className="px-5 py-3.5 text-center font-bold text-[#1B365D]">
                    {row.y25}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Downloadable Activity Reports */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {annualReports.map((rep) => (
            <div
              key={rep.year}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF8F4] p-6 transition hover:border-[#1B365D]/40"
            >
              <div>
                <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-[#9c690b]">
                  {rep.year}
                </span>
                <h3 className="mt-3 text-lg font-bold text-[#1B365D]">
                  {t(rep.titleEn, rep.titleMr)}
                </h3>
                <p className="mt-2 text-justify text-sm text-slate-600 hyphens-auto">
                  {t(rep.highlightEn, rep.highlightMr)}
                </p>
              </div>
              <a
                href={rep.fileUrl}
                download
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#1B365D] hover:text-[#C6862B]"
              >
                <FileDown className="h-4 w-4" />
                {t("Download Activity Report (.docx)", "कार्य अहवाल डाउनलोड करा (.docx)")}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
