import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TrustClient from "./TrustClient";

export const metadata: Metadata = pageMetadata({
  path: "/trust-security",
  title: "Security, Data Protection & Uptime",
  description: "AES-256 encryption, TLS 1.3, role-based access, SSO and a 99.9% uptime SLA. How Ajil protects client and customer data across its logistics platform.",
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.ajilb2b.com" },
    { "@type": "ListItem", "position": 2, "name": "Trust & Security", "item": "https://www.ajilb2b.com/trust-security" },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <TrustClient />
    </>
  );
}
