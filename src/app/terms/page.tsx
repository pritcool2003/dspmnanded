import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `Terms of Use & Legal Disclosures | ${siteConfig.nameEn}`,
  description:
    "Terms of use, statutory registration disclosures (CSR-1, 12A, 80G, Society & Public Trust), and donation guidelines for Shree Dattatraya Shikshn Prasarakmandal Nanded.",
  alternates: {
    canonical: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
          Legal &amp; Governance
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
          Terms of Use &amp; Statutory Disclosures
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last updated: December 2026 • {siteConfig.nameEn}
        </p>

        <div className="mt-8 space-y-6 text-justify text-sm leading-relaxed text-slate-700 hyphens-auto sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">1. Organization Identity</h2>
            <p className="mt-2">
              This website is operated by {siteConfig.nameEn} ({siteConfig.shortName}), a
              non-profit charitable trust registered under the Societies Registration Act,
              1860 (MAHARASHTRA-83/86 NANDED) and the Bombay Public Trusts Act, 1950 (F-1288
              Nanded), with MCA CSR-1 registration (CSR00121230), Income Tax 12A
              (AALTS1386CE20261), 80G (AALTS1386CF20261), and NITI Aayog NGO Darpan
              (MH/2026/1288955).
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">2. Informational Purpose</h2>
            <p className="mt-2">
              All activity reports, registration certificates, and impact metrics published on
              this website are provided for public transparency, CSR due diligence, and donor
              verification. Official certificates are available in PDF format in our{" "}
              <Link href="/#compliance" className="font-semibold text-[#1B365D] underline">
                Compliance section
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">3. Donations &amp; 80G Receipts</h2>
            <p className="mt-2">
              Contributors seeking 80G tax-exemption receipts or CSR partnership
              documentation should verify official bank details directly with the Mandal
              office via{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-[#1B365D] underline"
              >
                {siteConfig.contact.email}
              </a>{" "}
              or {siteConfig.contact.phone}.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">4. Contact</h2>
            <p className="mt-2">
              Registered Office: {siteConfig.contact.addressEn}. For any legal or governance
              queries, please visit our{" "}
              <Link href="/contact/" className="font-semibold text-[#1B365D] underline">
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
