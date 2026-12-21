import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import NewsroomView from "@/components/site/generated/NewsroomView";
import { publishedArticles } from "@/lib/content/insights";
import { breadcrumbSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/insights",
  title: "News, Insights and Press | Ajil Logistics",
  description:
    "Ajil news and announcements, practical guides on last-mile delivery and dispatch in Qatar, and the press kit with logos, facts and media contacts.",
  noindex: publishedArticles().length === 0,
});

export default function InsightsIndex() {
  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Newsroom", path: "/insights" }])} />
      <NewsroomView />
    </>
  );
}
