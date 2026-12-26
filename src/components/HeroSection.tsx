"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  ShieldCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { siteConfig } from "@/data/siteConfig";
import { impactStats } from "@/data/content";

const heroSlides = [
  {
    src: "/images/gallery/school-digital-classroom.jpg",
    captionEn: "Digital Smart Classroom — Shri Chhatrapati Shivaji Vidyalaya",
    captionMr: "डिजिटल स्मार्ट क्लासरूम — श्री छत्रपती शिवाजी विद्यालय",
  },
  {
    src: "/images/gallery/health-stop-tb-van-2013.jpg",
    captionEn: "CHAI Project Akshaya — Stop TB Awareness Campaign",
    captionMr: "चाय (CHAI) प्रोजेक्ट अक्षया — क्षयरोग जनजागृती अभियान",
  },
  {
    src: "/images/gallery/health-women-rally.jpg",
    captionEn: "Women's Participation in Health & AIDS Awareness Rally",
    captionMr: "आरोग्य व एड्स जनजागृती रॅलीत महिलांचा सक्रिय सहभाग",
  },
  {
    src: "/images/gallery/community-folk-troupe-1.jpg",
    captionEn: "In-House Folk Artists Troupe — Community Awareness",
    captionMr: "संस्थेचे लोककला पथक — सामाजिक प्रबोधन कार्यक्रम",
  },
];

export function HeroSection() {
  const { t } = useLanguage();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [paused]);

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % heroSlides.length);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F4] to-[#F2EDE4]">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-10">
        <div className="lg:col-span-7">
          <div className="inline-flex items-start gap-2 rounded-2xl border border-[#C6862B]/40 bg-[#C6862B]/10 px-3 py-1.5 text-xs font-bold text-[#8E5B12] sm:items-center sm:rounded-full sm:py-1">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C6862B] sm:mt-0" />
            <span>
              {t(
                "Est. 24 March 1986 • CSR-1 (CSR00121230) • 80G & 12A Approved",
                "स्थापना २४ मार्च १९८६ • CSR-1 (CSR00121230) • 80G व 12A मान्यताप्राप्त"
              )}
            </span>
          </div>

          <h1 className="mt-3.5 text-2xl font-extrabold tracking-tight text-[#1B365D] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.14]">
            {t(
              "Empowering Nanded Through Education, Health & Community",
              "शिक्षण, आरोग्य व समाजविकासातून नांदेडचे सक्षमीकरण"
            )}
          </h1>

          <p className="mt-2.5 text-sm font-semibold text-[#C6862B] sm:text-base">
            {t(siteConfig.taglineEn, siteConfig.taglineMr)}
          </p>

          <p className="mt-3 max-w-2xl text-justify text-sm leading-relaxed text-slate-700 hyphens-auto sm:text-base">
            {t(
              "For nearly four decades since 1986, Shree Dattatraya Shikshn Prasarakmandal Nanded has served grassroots communities through schools, girls' education, TB & HIV/AIDS awareness, women's self-help groups, and folk arts.",
              "१९८६ पासून गेल्या चार दशकांपासून नांदेड जिल्ह्यात शाळा, मुलींचे शिक्षण, क्षयरोग व HIV/AIDS जनजागृती, महिला बचत गट आणि लोककला पथकाच्या माध्यमातून समाजसेवेचे कार्य अखंड सुरू आहे."
            )}
          </p>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
            <Link
              href="/#initiatives"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1B365D] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#132743] sm:w-auto"
            >
              {t("Explore Our Initiatives", "आमचे उपक्रम पहा")}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/#compliance"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#1B365D]/30 bg-white px-6 py-3 text-sm font-semibold text-[#1B365D] shadow-sm transition hover:border-[#1B365D] hover:bg-stone-50 sm:w-auto"
            >
              {t("CSR & 80G Credentials", "CSR व ८०जी नोंदणी तपशील")}
            </Link>
          </div>
        </div>

        {/* Hero Visual Slider Card */}
        <div className="lg:col-span-5">
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="relative overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 shadow-lg"
          >
            <div className="relative h-56 w-full overflow-hidden rounded-xl sm:h-64 lg:h-72">
              {heroSlides.map((slide, idx) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={t(slide.captionEn, slide.captionMr)}
                  className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-700 ${
                    idx === current ? "opacity-100" : "pointer-events-none opacity-0"
                  }`}
                />
              ))}

              {/* Subtle Caption Gradient */}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-3 pt-8">
                <p className="text-xs font-semibold text-white sm:text-sm">
                  {t(heroSlides[current].captionEn, heroSlides[current].captionMr)}
                </p>
              </div>

              {/* Prev / Next Controls */}
              <button
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-2 top-1/3 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#1B365D] shadow transition hover:bg-white sm:left-2.5 sm:top-1/2"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-2 top-1/3 -translate-y-1/2 rounded-full bg-white/85 p-1.5 text-[#1B365D] shadow transition hover:bg-white sm:right-2.5 sm:top-1/2"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Slide Dots */}
            <div className="mt-2.5 flex justify-center gap-1.5">
              {heroSlides.map((slide, idx) => (
                <button
                  key={slide.src}
                  onClick={() => setCurrent(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === current ? "w-6 bg-[#1B365D]" : "w-1.5 bg-stone-300"
                  }`}
                />
              ))}
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[11px] sm:gap-2 sm:text-xs">
              <div className="rounded-lg bg-[#FAF8F4] p-2 text-[#1B365D] sm:p-2.5">
                <BookOpen className="mx-auto h-4 w-4 text-[#C6862B]" />
                <p className="mt-1 font-bold leading-tight">{t("3 Schools", "३ शाळा")}</p>
              </div>
              <div className="rounded-lg bg-[#FAF8F4] p-2 text-[#1B365D] sm:p-2.5">
                <HeartPulse className="mx-auto h-4 w-4 text-[#B83232]" />
                <p className="mt-1 font-bold leading-tight">{t("TB & HIV Care", "आरोग्य सेवा")}</p>
              </div>
              <div className="rounded-lg bg-[#FAF8F4] p-2 text-[#1B365D] sm:p-2.5">
                <Award className="mx-auto h-4 w-4 text-[#2F6F4E]" />
                <p className="mt-1 font-bold leading-tight">{t("180+ SHG Women", "१८०+ बचत गट")}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Strip (sfpi.org style) */}
      <div className="bg-[#1B365D] text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-6 lg:grid-cols-6 lg:px-8">
          {impactStats.map((stat) => (
            <div key={stat.labelEn} className="text-center">
              <p className="text-2xl font-extrabold text-[#F2B749] sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-200">
                {t(stat.labelEn, stat.labelMr)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
