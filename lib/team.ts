import { ORG_ID } from "./schema";
import { absoluteUrl } from "./site";

export type TeamMember = {
  name: string;
  initials: string;
  role: string;
  summary: string;
  /** Profile page path, when one exists. */
  profilePath?: string;
  photo?: string;
  highlights?: string[];
};

export const TEAM: TeamMember[] = [
  {
    name: "Umair Naseem Khan",
    initials: "UN",
    role: "Founder & Chief Executive Officer",
    summary: "8+ years building and scaling logistics operations across GCC, from talabat country head to founding Ajil.",
    profilePath: "/team/umair-naseem-khan",
    photo: "/ceo.png",
    highlights: ["talabat · 5+ yrs", "Baladi Express · COO", "Fetchr · Ops Leader", "PepsiCo · Supply Chain"],
  },
  {
    name: "Kalam Rabbani",
    initials: "KR",
    role: "Operations Incharge",
    summary: "Oversees fleet, warehouse and dispatch operations for Ajil Logistics Services across Qatar and UAE.",
  },
  {
    name: "Abdullah Rao",
    initials: "AR",
    role: "Operations Specialist",
    summary: "Operations Specialist at Ajil Logistics Services.",
  },
];

export const teamSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Ajil Logistics Services Leadership Team",
  itemListElement: TEAM.map((m, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: m.name,
      jobTitle: m.role,
      description: m.summary,
      worksFor: { "@id": ORG_ID },
      ...(m.profilePath ? { url: absoluteUrl(m.profilePath) } : {}),
    },
  })),
};
