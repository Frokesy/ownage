import type { CmsPage, SiteSettings } from "../lib/sanity";
import { properties } from "./properties";

// Profile copy supplied in public/OWNAGE GROUP.pdf.
const whoWeAre = "Ownage Group is a prop-tech infrastructure company that makes property ownership super easy, more transparent, and easier to access across Africa.";
const whatWeDo = "We help everyday Africans turn income into ownership through technology-enabled systems, investment opportunities, modern construction and climate-smart agricultural developments.";
const whyWeExist = "We exist to make property ownership feel peaceful. Zero dishonesty. Zero empty promises. Just transparent service, visible results and a highly responsive team.";
const whatWeBuild = "We are building AI-driven digital infrastructure to modernise African real estate by replacing slow, traditional processes with a fast, tech-enabled, transparent platform.";
const whereWeAreGoing = "We want to make property investment as seamless as a bank transfer and create a gateway to wealth creation for a new generation of Africans.";
export const taglineParts = ["Your Name,", "Your Fingerprint,", "Your Peace"] as const;
const tagline = taglineParts.join(" ");
const values = [
  { title: "Empathy Over Anything", text: "We keep you at the centre of everything we do." },
  { title: "Truth Over Deceit", text: "We offer transparent service and visible results." },
  { title: "Honour and Excellence", text: "We do business with honour, excellence and fast access to documents." },
  { title: "Tech + Touch = Trust", text: "We combine technology with a highly responsive team." },
];

export const phone = "+2348089383004";

export const profilePages: CmsPage[] = [
  {
    pageKey: "home",
    hero: { title: tagline, subtitle: whoWeAre, primaryLabel: "Explore Our Estates", primaryHref: "/project", secondaryLabel: "About Ownage Group", secondaryHref: "/about" },
    sections: [
      { key: "whoWeAre", eyebrow: "Who We Are", title: "We help everyday Africans turn income into ownership", body: [whoWeAre, whatWeDo] },
      { key: "services", title: "Our Estates", subtitle: "Explore our residential and climate-smart agricultural estates in Oyo State." },
      { key: "whyOwnage", title: "What Makes Us Different", subtitle: "We put you at the centre of what we do.", items: values },
      { key: "experts", title: "What We Are Building", subtitle: whatWeBuild, buttonLabel: "About Ownage Group", buttonHref: "/about" },
      { key: "cta", title: tagline, subtitle: "Explore our estates or talk to us about your next step toward ownership." },
    ],
  },
  {
    pageKey: "about",
    hero: { title: "About Ownage Group", subtitle: tagline },
    sections: [
      { key: "intro", eyebrow: "Who We Are", body: [whoWeAre, whatWeDo, whyWeExist] },
      { key: "principles", items: values },
      { key: "story", eyebrow: "What We Are Building", body: [whatWeBuild, "We are rethinking how property ownership serves a new generation of Africans who expect speed, transparency and fulfilment in every transaction.", whereWeAreGoing] },
    ],
  },
  {
    pageKey: "projects",
    hero: { title: "Our Estates", subtitle: "Explore our residential and climate-smart agricultural estates in Oyo State." },
  },
  {
    pageKey: "contact",
    hero: { title: "Get in touch", subtitle: "Talk to us about our estates, inspections or payment plans." },
    sections: [
      { key: "intro", title: "Let's Talk", subtitle: "We can help you take the next step toward property ownership." },
      { key: "interestOptions", items: properties.map(({ id, title }) => ({ title, value: id })) },
      { key: "budgetOptions", items: [
        { title: "Under ₦1 million", value: "under-1m" },
        { title: "₦1–5 million", value: "1m-5m" },
        { title: "₦5–10 million", value: "5m-10m" },
        { title: "₦10 million and above", value: "10m-plus" },
      ] },
    ],
  },
];

export const profileSettings: SiteSettings = {
  companyName: "Ownage Group",
  footerDescription: whoWeAre,
  contactPhone: phone,
  socialLinks: [
    { label: "Instagram", href: "https://www.instagram.com/ownagegroup?igsh=enoxZmQ2dDlwc3Bt" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/ownagegroup/" },
    { label: "X", href: "https://x.com/ownagegroup?s=21" },
    { label: "Facebook", href: "https://www.facebook.com/share/1B8EqFGuwp/?mibextid=wwXIfr" },
    { label: "TikTok", href: "https://www.tiktok.com/@ownagegroup?_r=1&_t=ZS-96MbFdGEUqG" },
  ],
};
