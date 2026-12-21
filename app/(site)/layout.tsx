import type { ReactNode } from "react";
import HeaderMarkup from "@/components/site/generated/HeaderMarkup";
import Sprite from "@/components/site/generated/Sprite";
import CloseBand from "@/components/site/generated/CloseBand";
import FooterMarkup from "@/components/site/generated/FooterMarkup";
import { ChromeEffects, PageEffects } from "@/components/site/SiteEffects";

// Shared frame for every English page: header, icon sprite, the closing band and footer.
// The markup is server-rendered; behaviour is attached by the two effect islands.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <HeaderMarkup />
      <Sprite />
      <main id="site-main">{children}</main>
      <CloseBand />
      <FooterMarkup />
      <ChromeEffects />
      <PageEffects rootId="site-main" />
    </>
  );
}
