import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import AccountDeletionClient from "./AccountDeletionClient";

export const metadata: Metadata = pageMetadata({
  path: "/account-deletion",
  absoluteTitle: true,
  title: "Request Account Deletion | Ajil Runner",
  description: "Submit a request to delete your Ajil Runner account and associated data.",
  noindex: true,
});

export default function AccountDeletionPage() {
  return <AccountDeletionClient />;
}
