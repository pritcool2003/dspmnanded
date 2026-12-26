import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.nameEn}`,
  description:
    "Privacy policy for Shree Dattatraya Shikshn Prasarakmandal Nanded website regarding browser storage, inquiry emails, and data protection.",
  alternates: {
    canonical: "/privacy-policy/",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <span className="text-xs font-bold uppercase tracking-widest text-[#C6862B]">
          Privacy &amp; Data Protection
        </span>
        <h1 className="mt-2 text-3xl font-extrabold text-[#1B365D] sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Last updated: December 2026 • {siteConfig.nameEn}
        </p>

        <div className="mt-8 space-y-6 text-justify text-sm leading-relaxed text-slate-700 hyphens-auto sm:text-base">
          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">1. No Tracking Cookies</h2>
            <p className="mt-2">
              This website is a static informational site and does not use advertising or
              third-party analytics cookies. We only store your selected display language
              (English or Marathi) locally in your browser&apos;s{" "}
              <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">
                localStorage
              </code>{" "}
              under the key <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs">dspm_lang</code>.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">2. Inquiry Form &amp; Emails</h2>
            <p className="mt-2">
              When you submit the inquiry form on our{" "}
              <Link href="/contact/" className="font-semibold text-[#1B365D] underline">
                Contact page
              </Link>
              , your browser opens your default email client to send the message directly to{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="font-semibold text-[#1B365D] underline"
              >
                {siteConfig.contact.email}
              </a>
              . No form data is stored on any external database by this website.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#1B365D]">3. Contact Us</h2>
            <p className="mt-2">
              If you have questions about this policy or wish to request removal of any
              correspondence, please contact us at {siteConfig.contact.email} or{" "}
              {siteConfig.contact.phone}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
