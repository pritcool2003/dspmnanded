"use client";

import React, { useState } from "react";
import { Building2, HeartHandshake, Mail, MapPin, Phone, QrCode, Send } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";

export function SupportContactSection() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("CSR Partnership / Grant");
  const [message, setMessage] = useState("");

  const mailtoHref = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(
    `[DSPM Website] ${topic} - ${name}`
  )}&body=${encodeURIComponent(
    `Name / Organization: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`
  )}`;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    window.location.href = mailtoHref;
  };

  return (
    <section id="support" className="scroll-mt-40 bg-white py-12 sm:scroll-mt-36 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Support / 80G & CSR Banner */}
        <div className="grid gap-8 rounded-3xl border border-amber-200 bg-gradient-to-br from-[#FEF6E6] to-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#C6862B]/15 px-3 py-1 text-xs font-bold text-[#9c690b]">
              <HeartHandshake className="h-4 w-4" />
              <span>{t("CSR-1 & 80G Tax-Exempt Support", "CSR-1 व ८०जी कर सवलत सहकार्य")}</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold text-[#1B365D] sm:text-3xl">
              {t(
                "Partner With Us or Support Our Mission",
                "आमच्या कार्यात सहभागी व्हा किंवा आर्थिक सहकार्य करा"
              )}
            </h2>
            <p className="mt-3 text-justify text-sm leading-relaxed text-slate-700 hyphens-auto sm:text-base">
              {t(
                "Contributions to Shree Dattatraya Shikshn Prasarakmandal Nanded qualify for 80G tax deduction (URN: AALTS1386CF20261) and corporate CSR funding (MCA CSR-1: CSR00121230).",
                "संस्थेला दिलेली देणगी ८०जी (80G) कर सवलतीस पात्र आहे (URN: AALTS1386CF20261) तसेच संस्था कॉर्पोरेट CSR प्रकल्पांसाठी नोंदणीकृत आहे (CSR00121230)."
              )}
            </p>

            {/* Bank & UPI Placeholder Card */}
            <div className="mt-6 rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#1B365D]">
                  <Building2 className="h-4 w-4 text-[#C6862B]" />
                  {t("Bank Transfer / UPI Details", "बँक खाते / UPI तपशील")}
                </h3>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                  {t("To be updated", "लवकरच अद्ययावत")}
                </span>
              </div>
              <dl className="mt-4 grid gap-2 text-xs sm:grid-cols-2 sm:text-sm">
                <div>
                  <dt className="text-slate-500">{t("Account Name", "खाते नाव")}</dt>
                  <dd className="font-semibold text-slate-800">
                    {siteConfig.donationPlaceholder.accountName}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t("Bank Name", "बँकेचे नाव")}</dt>
                  <dd className="font-semibold text-slate-800">
                    {siteConfig.donationPlaceholder.bankName}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t("Account No.", "खाते क्रमांक")}</dt>
                  <dd className="font-mono font-semibold text-slate-800">
                    {siteConfig.donationPlaceholder.accountNumber}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">{t("IFSC / UPI ID", "IFSC / UPI आयडी")}</dt>
                  <dd className="font-mono font-semibold text-slate-800">
                    {siteConfig.donationPlaceholder.ifscCode}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* QR Placeholder */}
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-amber-300 bg-white p-6 text-center lg:col-span-5">
            <div className="flex h-36 w-36 items-center justify-center rounded-2xl bg-stone-100 text-slate-400">
              <QrCode className="h-20 w-20" />
            </div>
            <p className="mt-4 text-sm font-bold text-[#1B365D]">
              {t("UPI QR Code (Placeholder)", "UPI QR कोड (लवकरच उपलब्ध)")}
            </p>
            <p className="mt-1 text-justify text-xs text-slate-500 hyphens-auto">
              {t(
                "Official QR code & bank details will be updated here shortly. Please contact us for 80G receipts or CSR proposals.",
                "अधिकृत QR कोड व बँक तपशील लवकरच येथे जोडले जातील. ८०जी पावती व CSR प्रस्तावासाठी कृपया संपर्क साधा."
              )}
            </p>
          </div>
        </div>

        {/* Contact & Inquiry Grid */}
        <div id="contact" className="scroll-mt-40 mt-14 grid gap-10 sm:scroll-mt-36 lg:mt-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
              {t("Get in Touch", "संपर्क साधा")}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#1B365D]">
              {t("Contact Our Office", "संस्थेचे कार्यालय")}
            </h2>
            <div className="mt-6 space-y-5 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
                <div>
                  <p className="font-bold text-slate-900">{t("Registered Office", "नोंदणीकृत पत्ता")}</p>
                  <p className="mt-1">{t(siteConfig.contact.addressEn, siteConfig.contact.addressMr)}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
                <div>
                  <p className="font-bold text-slate-900">{t("Email", "ईमेल")}</p>
                  <div className="mt-1 flex flex-col gap-1">
                    {siteConfig.contact.emails.map((item) => (
                      <a
                        key={item}
                        href={`mailto:${item}`}
                        className="break-all font-medium text-[#1B365D] hover:underline"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#1B365D]" />
                <div>
                  <p className="font-bold text-slate-900">{t("Phone / WhatsApp", "फोन / व्हॉट्सॲप")}</p>
                  <a
                    href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                    className="mt-1 block font-medium text-[#1B365D] hover:underline"
                  >
                    {siteConfig.contact.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-stone-200 bg-[#FAF8F4] p-6 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-bold text-[#1B365D]">
              {t("CSR, Volunteer & General Inquiry", "CSR, स्वयंसेवक व सामान्य चौकशी")}
            </h3>
            {submitted ? (
              <div className="mt-6 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-800">
                <p>
                  {t(
                    "Your email client has been opened with your inquiry details. You can also send directly to shridsp1288@gmail.com.",
                    "तुमच्या संदेशासह ईमेल अ‍ॅप उघडले आहे. आपण थेट shridsp1288@gmail.com वरही ईमेल पाठवू शकता."
                  )}
                </p>
                <div className="flex flex-wrap gap-3">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1B365D] px-4 py-1.5 text-xs font-bold text-white"
                  >
                    {t("Open Email Again", "पुन्हा ईमेल उघडा")}
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="text-xs font-semibold text-emerald-900 underline"
                  >
                    {t("Send another message", "नवीन संदेश लिहा")}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-5 grid gap-4 sm:grid-cols-2"
                {...({
                  toolname: "submit_ngo_inquiry",
                  tooldescription:
                    "Prepare an email inquiry to Shree Dattatraya Shikshn Prasarakmandal Nanded for CSR, 80G donation, volunteering, or school questions.",
                } as Record<string, string>)}
              >
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t("Your Name / Organization", "तुमचे नाव / संस्था")}
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1B365D]"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t("Email Address", "ईमेल पत्ता")}
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1B365D]"
                />
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1B365D] sm:col-span-2"
                >
                  <option value="CSR Partnership / Grant">
                    {t("CSR Partnership / Grant", "CSR भागीदारी")}
                  </option>
                  <option value="80G Donation Receipt Inquiry">
                    {t("80G Donation Receipt Inquiry", "८०जी देणगी चौकशी")}
                  </option>
                  <option value="Volunteer / Internship">
                    {t("Volunteer / Internship", "स्वयंसेवक सहभाग")}
                  </option>
                  <option value="General / School Inquiry">
                    {t("General / School Inquiry", "सामान्य / शाळा चौकशी")}
                  </option>
                </select>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t("Your message...", "तुमचा संदेश...")}
                  className="rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1B365D] sm:col-span-2"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#132743] sm:col-span-2"
                >
                  <Send className="h-4 w-4" />
                  {t("Send Inquiry", "संदेश पाठवा")}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
