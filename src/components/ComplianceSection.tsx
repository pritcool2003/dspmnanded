"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";

export function ComplianceSection() {
  const { t } = useLanguage();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedId(id);
    setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
  };

  return (
    <section id="compliance" className="scroll-mt-36 bg-[#1B365D] py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {t("Governance & Transparency", "नोंदणी व पारदर्शकता")}
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            {t(
              "Statutory Registrations & CSR Eligibility",
              "शासकीय नोंदणी व CSR पात्रता प्रमाणपत्रे"
            )}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {t(
              "Verified legal credentials enabling corporate CSR partnerships and 80G tax-exempt contributions.",
              "कॉर्पोरेट CSR भागीदारी आणि ८०जी (80G) कर सवलत देणग्यांसाठी सर्व अधिकृत शासकीय नोंदणी प्रमाणपत्रे."
            )}
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteConfig.registrations.map((reg) => (
            <div
              key={reg.id}
              className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur transition hover:bg-white/15"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <ShieldCheck className="h-5 w-5 text-amber-400" />
                  <span className="text-xs font-medium text-slate-300">{reg.date}</span>
                </div>
                <h3 className="mt-3 text-base font-bold text-white">
                  {t(reg.titleEn, reg.titleMr)}
                </h3>
                <div className="mt-2 flex items-center justify-between gap-2 rounded-lg bg-black/20 px-3 py-1.5">
                  <p className="font-mono text-sm font-bold text-amber-300">{reg.number}</p>
                  <button
                    onClick={() => handleCopy(reg.id, reg.number)}
                    aria-label={`Copy ${reg.number}`}
                    className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] font-medium text-slate-200 transition hover:bg-white/15 hover:text-white"
                  >
                    {copiedId === reg.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-300">{t("Copied", "कॉपी केले")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>{t("Copy", "कॉपी")}</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="mt-2.5 text-xs text-slate-300">
                  {t(reg.authorityEn, reg.authorityMr)}
                </p>
              </div>

              {reg.pdfUrl && (
                <a
                  href={reg.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-white"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  {t("View Official Certificate (PDF)", "अधिकृत प्रमाणपत्र पहा (PDF)")}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
