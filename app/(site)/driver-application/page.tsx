import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import DriverApplicationClient from "./DriverApplicationClient";

export const metadata: Metadata = pageMetadata({
  path: "/driver-application",
  title: "Driver & Rider Job Application",
  description: "Apply to drive or ride with Ajil. Weekly payouts, stacked daily routes, health insurance, visa support and performance bonuses.",
});

export default function Page() {
  return <DriverApplicationClient />;
}
