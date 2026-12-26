"use client";

import { useEffect } from "react";
import { siteConfig } from "@/data/siteConfig";
import { annualReports, initiatives, yearlyMetrics } from "@/data/content";

interface ModelContextTool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (args?: Record<string, unknown>) => Promise<unknown> | unknown;
}

interface NavigatorWithModelContext extends Navigator {
  modelContext?: {
    registerTool: (tool: ModelContextTool) => void;
  };
}

export function WebMCPProvider() {
  useEffect(() => {
    const nav = navigator as NavigatorWithModelContext;
    if (!nav.modelContext || typeof nav.modelContext.registerTool !== "function") {
      return;
    }

    try {
      nav.modelContext.registerTool({
        name: "get_ngo_credentials",
        description:
          "Get statutory registrations (MCA CSR-1, 80G, 12A, NITI Aayog NGO Darpan, Society & Trust Reg) and official certificate PDF URLs for DSPM Nanded.",
        inputSchema: {
          type: "object",
          properties: {},
        },
        execute: () => ({
          organization: siteConfig.nameEn,
          shortName: siteConfig.shortName,
          establishedYear: siteConfig.establishedYear,
          registrations: siteConfig.registrations.map((reg) => ({
            id: reg.id,
            title: reg.titleEn,
            number: reg.number,
            date: reg.date,
            authority: reg.authorityEn,
            pdfUrl: reg.pdfUrl ? `https://sdspmnanded.org${reg.pdfUrl}` : null,
          })),
        }),
      });

      nav.modelContext.registerTool({
        name: "get_initiatives_and_impact",
        description:
          "Get the four core initiatives, multi-year beneficiary metrics (2023-2026), and annual activity report links for DSPM Nanded.",
        inputSchema: {
          type: "object",
          properties: {},
        },
        execute: () => ({
          initiatives: initiatives.map((item) => ({
            id: item.id,
            title: item.titleEn,
            summary: item.summaryEn,
            highlights: item.highlightsEn,
          })),
          yearlyMetrics: yearlyMetrics.map((m) => ({
            metric: m.metricEn,
            "2023-24": m.y23,
            "2024-25": m.y24,
            "2025-26": m.y25,
          })),
          annualReports: annualReports.map((r) => ({
            year: r.year,
            title: r.titleEn,
            highlight: r.highlightEn,
            fileUrl: `https://sdspmnanded.org${r.fileUrl}`,
          })),
        }),
      });

      nav.modelContext.registerTool({
        name: "get_contact_info",
        description:
          "Get registered office address, phone/WhatsApp, email addresses, and trustees PDF link for DSPM Nanded.",
        inputSchema: {
          type: "object",
          properties: {},
        },
        execute: () => ({
          organization: siteConfig.nameEn,
          address: siteConfig.contact.addressEn,
          phone: siteConfig.contact.phone,
          emails: siteConfig.contact.emails,
          trusteesPdfUrl: "https://sdspmnanded.org/compliance/Trustees_Office_Bearers_List.pdf",
        }),
      });
    } catch {
      // Ignore duplicate registration errors across hot reloads
    }
  }, []);

  return null;
}
