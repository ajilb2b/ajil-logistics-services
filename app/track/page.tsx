import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TrackClient from "./TrackClient";

export const metadata: Metadata = pageMetadata({
  path: "/track",
  title: "Track Your Delivery",
  description: "Enter your Ajil tracking number to see live delivery status, from pickup to proof of delivery.",
});

export default async function TrackPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <TrackClient initialId={id} />;
}
