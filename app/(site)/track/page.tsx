import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TrackView from "@/components/site/generated/TrackView";

export const metadata: Metadata = pageMetadata({
  path: "/track",
  title: "Track Your Delivery",
  description: "Enter your Ajil tracking number to see live delivery status, from pickup to proof of delivery.",
});

// Static page; the ?id= deep link is read on the client so the page stays cacheable at the edge.
export default function TrackPage() {
  return <TrackView />;
}
