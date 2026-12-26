import type { Metadata } from "next";
import { SupportContactSection } from "@/components/SupportContactSection";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `Contact & CSR Support | ${siteConfig.nameEn}`,
  description:
    "Contact Shree Dattatraya Shikshn Prasarakmandal Nanded in CIDCO-2, Nanded for CSR partnerships, 80G tax-exempt support, volunteering, or school inquiries.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return <SupportContactSection />;
}
