"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Globe, HeartHandshake } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";

const navLinks = [
  { href: "/#about", en: "About Us", mr: "संस्थेविषयी" },
  { href: "/#initiatives", en: "Initiatives", mr: "उपक्रम" },
  { href: "/#impact", en: "Impact & Reports", mr: "प्रभाव व अहवाल" },
  { href: "/#compliance", en: "Compliance", mr: "नोंदणी व पारदर्शकता" },
  { href: "/#gallery", en: "Gallery", mr: "गॅलरी" },
  { href: "/#contact", en: "Contact", mr: "संपर्क" },
];

export function Navbar() {
  const { lang, toggleLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const ids = ["about", "initiatives", "impact", "compliance", "gallery", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/95 backdrop-blur">
      {/* Top Trust Strip */}
      <div className="bg-[#1B365D] px-3 py-1.5 text-center text-[10px] font-medium leading-snug tracking-wide text-slate-100 sm:px-4 sm:text-[11px]">
        <span>
          {t(
            "Registered NGO Since 1986 • MCA CSR-1: CSR00121230 • 80G & 12A Approved • NITI Aayog Darpan: MH/2026/1288955",
            "१९८६ पासून कार्यरत नोंदणीकृत संस्था • MCA CSR-1: CSR00121230 • 80G व 12A मान्यताप्राप्त • नीती आयोग दर्पण: MH/2026/1288955"
          )}
        </span>
      </div>

      {/* Brand Row */}
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 py-2 lg:justify-center lg:py-2.5">
          {/* Mobile Menu Button (left on mobile) */}
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle Menu"
            className="shrink-0 rounded-lg p-1.5 text-slate-700 hover:bg-stone-100 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo & NGO Name */}
          <Link
            href="/"
            className="flex min-w-0 flex-1 items-center justify-center gap-2 text-left sm:gap-3 lg:flex-initial"
          >
            <img
              src="/images/logo.jpg"
              alt={siteConfig.nameEn}
              className="h-9 w-9 shrink-0 rounded-full border-2 border-[#C6862B]/60 object-cover shadow-sm sm:h-11 sm:w-11"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-extrabold leading-tight tracking-tight text-[#1B365D] sm:text-lg lg:text-xl">
                {t(siteConfig.nameEn, siteConfig.nameMr)}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold leading-tight tracking-wide text-[#C6862B] sm:text-[11px] lg:text-center">
                {t(siteConfig.taglineEn, siteConfig.taglineMr)}
              </p>
            </div>
          </Link>

          {/* Language Toggle (right on mobile) */}
          <button
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-300 px-2.5 py-1 text-xs font-semibold text-slate-700 lg:hidden"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "en" ? "मराठी" : "EN"}
          </button>
        </div>

        {/* Centered Navigation Menu Below Brand */}
        <nav className="hidden items-center justify-center gap-7 border-t border-stone-200/80 py-2 lg:flex">
          {navLinks.map((item) => {
            const id = item.href.replace("/#", "");
            const isActive = activeId === id;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition hover:text-[#1B365D] ${
                  isActive
                    ? "text-[#1B365D] underline decoration-[#C6862B] decoration-2 underline-offset-4"
                    : "text-slate-700 hover:underline hover:decoration-[#C6862B] hover:decoration-2 hover:underline-offset-4"
                }`}
              >
                {t(item.en, item.mr)}
              </Link>
            );
          })}

          <span className="h-4 w-px bg-stone-300" aria-hidden="true" />

          <button
            onClick={toggleLang}
            aria-label="Toggle Language"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-[#1B365D] hover:text-[#1B365D]"
          >
            <Globe className="h-3.5 w-3.5" />
            {lang === "en" ? "मराठी" : "English"}
          </button>

          <Link
            href="/#support"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#C6862B] px-4 py-1.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#A86F1F]"
          >
            <HeartHandshake className="h-3.5 w-3.5" />
            {t("Support Us (80G)", "सहकार्य करा (80G)")}
          </Link>
        </nav>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-700 hover:bg-stone-100"
              >
                {t(item.en, item.mr)}
              </Link>
            ))}
            <Link
              href="/#support"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#C6862B] px-4 py-2.5 text-sm font-bold text-white"
            >
              <HeartHandshake className="h-4 w-4" />
              {t("Support Us (80G / CSR)", "सहकार्य करा (80G / CSR)")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
