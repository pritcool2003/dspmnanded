import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.nameEn}`,
  description:
    "Learn about the history, founder Late Shri Gangadharrao Dattaram Mahagave, milestones since 1986, and trustees of Shree Dattatraya Shikshn Prasarakmandal Nanded.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return <AboutSection />;
}
