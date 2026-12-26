"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#132743] text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Brand Column */}
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.jpg"
              alt={siteConfig.nameEn}
              className="h-12 w-12 rounded-full border border-amber-400 object-cover"
            />
            <div>
              <h3 className="text-base font-bold text-white">
                {t(siteConfig.nameEn, siteConfig.nameMr)}
              </h3>
              <p className="text-xs text-amber-400">
                {t(siteConfig.taglineEn, siteConfig.taglineMr)}
              </p>
            </div>
          </div>
          <p className="mt-4 text-justify text-sm leading-relaxed text-slate-300 hyphens-auto">
            {t(
              "Serving communities across Nanded district since 1986 through quality education, public health awareness, women's empowerment, and holistic rural development.",
              "१९८६ पासून नांदेड जिल्ह्यात गुणवत्तापूर्ण शिक्षण, आरोग्य जनजागृती, महिला सक्षमीकरण आणि सर्वांगीण ग्रामीण विकासासाठी कार्यरत."
            )}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs text-amber-300">
            <ShieldCheck className="h-4 w-4" />
            <span>CSR-1: CSR00121230 • 80G & 12A Certified</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
            {t("Quick Links", "महत्त्वाचे दुवे")}
          </h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li>
              <Link href="/about/" className="hover:text-white">
                {t("About Us & Historical Journey", "संस्थेची ऐतिहासिक वाटचाल")}
              </Link>
            </li>
            <li>
              <Link href="/#initiatives" className="hover:text-white">
                {t("Education, Health & SHG Initiatives", "शिक्षण, आरोग्य व बचत गट उपक्रम")}
              </Link>
            </li>
            <li>
              <Link href="/#impact" className="hover:text-white">
                {t("Impact & Annual Reports (2023–26)", "प्रभाव व वार्षिक अहवाल (२०२३-२६)")}
              </Link>
            </li>
            <li>
              <Link href="/#compliance" className="hover:text-white">
                {t("Governance & Statutory Registrations", "नोंदणी, १२ए, ८०जी व पारदर्शकता")}
              </Link>
            </li>
            <li>
              <Link href="/#gallery" className="hover:text-white">
                {t("Media & Photo Gallery", "छायाचित्र व वृत्तपत्र गॅलरी")}
              </Link>
            </li>
            <li>
              <Link href="/contact/" className="hover:text-white">
                {t("Contact & CSR / 80G Support", "संपर्क व CSR / ८०जी सहकार्य")}
              </Link>
            </li>
            <li>
              <Link href="/terms/" className="hover:text-white">
                {t("Terms of Use & Legal Disclosures", "वापराच्या अटी व कायदेशीर माहिती")}
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy/" className="hover:text-white">
                {t("Privacy Policy", "गोपनीयता धोरण")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
            {t("Contact Us", "संपर्क")}
          </h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <span>{t(siteConfig.contact.addressEn, siteConfig.contact.addressMr)}</span>
            </li>
            <li className="flex items-start gap-2.5">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
              <div className="flex flex-col gap-1">
                {siteConfig.contact.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="break-all hover:text-white">
                    {email}
                  </a>
                ))}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-amber-400" />
              <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`} className="hover:text-white">
                {siteConfig.contact.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-slate-400">
        <p>
          © {new Date().getFullYear()} {siteConfig.nameEn}.{" "}
          {t(
            "Registered under Societies Registration Act, 1860 (MAHARASHTRA-83/86 NANDED) & Bombay Public Trusts Act, 1950 (F-1288).",
            "सोसायटी नोंदणी अधिनियम १८६० (MAHARASHTRA-83/86 NANDED) व सार्वजनिक विश्वस्त कायदा १९५० (F-1288) अंतर्गत नोंदणीकृत."
          )}
        </p>
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] text-slate-300">
          <span>{t("Designed & Developed by", "डिझाइन व विकास:")}</span>
          <a
            href="https://prifabit.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-amber-400 transition hover:text-amber-300 hover:underline"
          >
            PriFab IT Solutions
          </a>
        </div>
      </div>
    </footer>
  );
}
