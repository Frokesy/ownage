type DetailSection = { title: string; paragraphs?: string[]; items?: string[] };
type Faq = { question: string; answer: string };

export type PropertyDetails = {
  id: string;
  img: string;
  category: string;
  title: string;
  desc: string;
  location: string;
  overview: string;
  options: { plotSize: string; price: string; deposit: string }[];
  sections: DetailSection[];
  faqs?: Faq[];
  returns?: { crop: string; duration: string; estimates: { size: string; realistic: string; optimistic: string }[] }[];
};

const imaniFaqs = [
  { question: "What title documents does Imani Residence have?", answer: "Imani sits on a Registered Survey. Other documents include the Payment Receipt, Contract of Sale, Deed of Assignment and Letter of Allocation." },
  { question: "Is the land free from government acquisition?", answer: "Ownage Group says each plot went through verification and due diligence before being offered for sale." },
  { question: "Can I pay in instalments?", answer: "Interest-free payment plans are available for up to six months." },
  { question: "Can Nigerians in the diaspora buy?", answer: "Yes. Buyers can complete the purchase remotely, with virtual inspections, digital documentation and dedicated support." },
  { question: "Are there any hidden charges after buying?", answer: "Ownage Group says no unexpected or undisclosed fees are added after purchase." },
];

export const properties: PropertyDetails[] = [
  {
    id: "imani-residence",
    title: "Imani Residence",
    category: "Residential estate",
    img: "/residence.jpg",
    desc: "A securely gated residential property along the growth corridors of Ibadan.",
    location: "Ayeelagbe Community, along Moniya–Iseyin Expressway, Ibadan, Oyo State",
    overview: "Imani Residence was built for the way you live and what you’re building for yourself. It’s eco-friendly, grounded and designed to give you peace of mind.",
    options: [
      { plotSize: "150 sqm", price: "₦599,900", deposit: "₦200,000" },
      { plotSize: "300 sqm", price: "₦1,250,000", deposit: "₦500,000" },
      { plotSize: "500 sqm", price: "₦2,000,000", deposit: "₦800,000" },
      { plotSize: "900 sqm", price: "₦3,600,000", deposit: "₦1,000,000" },
      { plotSize: "1,800 sqm", price: "₦7,500,000", deposit: "₦3,000,000" },
      { plotSize: "3,000 sqm", price: "₦12,000,000", deposit: "₦5,000,000" },
    ],
    sections: [
      { title: "Key features", items: ["Kids’ playground", "Mini-mart", "Lawn tennis court", "Gym and spa", "24/7 security", "Solar-powered streetlights", "Asphalt roads", "Drainage system"] },
      { title: "Nearby landmarks", items: ["Ibadan Circular Road Corridor, Moniya", "Obafemi Awolowo Train Station", "Ojoo Bus Terminal", "International Institute of Tropical Agriculture (IITA)", "Inland Container Dry Port"] },
    ],
    faqs: imaniFaqs,
  },
  {
    id: "imani-signature-court",
    title: "Imani Signature Court",
    category: "Premium residential district",
    img: "/court.jpg",
    desc: "An exclusive estate for high-value living.",
    location: "At the forefront of Imani Residence, Ibadan, Oyo State",
    overview: "Imani Signature Court is a premium residential district at the forefront of Imani Residence, designed for buyers who value prestige, luxury and generational wealth.",
    options: [
      { plotSize: "300 sqm", price: "₦13,500,000", deposit: "₦10,000,000" },
      { plotSize: "500 sqm", price: "₦22,500,000", deposit: "₦10,000,000" },
    ],
    sections: [
      { title: "Physical enhancements", items: ["Paved interlocking roads", "Underground drainage", "Pre-installed street lighting", "Palm-lined streets", "Dedicated green area and boulevard", "Architectural control guidelines", "Enhanced setbacks"] },
      { title: "Functional privileges", items: ["Fast-track documentation", "Priority infrastructure development", "Private gate lane and dedicated access", "Pre-approved building plan option", "Borehole connection access", "Dedicated Band A estate transformer"] },
    ],
    faqs: imaniFaqs,
  },
  {
    id: "farmova-gardens",
    title: "Farmova Gardens",
    category: "Climate-smart agricultural estate",
    img: "/estate.jpg",
    desc: "Own an agricultural asset. Earn passive income.",
    location: "Iseyin–Ogbomoso Expressway, Oyo State",
    overview: "Farmova Gardens is a managed agricultural estate designed for passive income and long-term value. You own the land while Ownage Group manages cultivation, farm operations and harvesting. The estate focuses on potatoes for shorter cycles and cassava for longer cycles, while supporting food security, local jobs and environmental sustainability.",
    options: [
      { plotSize: "500 sqm", price: "₦400,000", deposit: "₦200,000" },
      { plotSize: "1,500 sqm (half acre)", price: "₦1,200,000", deposit: "₦500,000" },
      { plotSize: "3,000 sqm (one acre)", price: "₦2,400,000", deposit: "₦1,000,000" },
    ],
    sections: [
      { title: "Key features", items: ["Green Lounge", "Forest House", "Farm Shop", "Wellness Garden", "NatureBnB"] },
      { title: "Nearby landmarks", items: ["Ladoke Akintola University of Technology (Iseyin Campus)", "Iseyin Hills Resort", "Adebayo Alao-Akala Expressway"] },
      { title: "Title documents", items: ["Land Purchase Receipt", "Contract of Sale", "Letter of Allocation", "Deed of Assignment", "Memorandum of Understanding"] },
      { title: "How Farmova Gardens works", items: ["Buy a plot, half acre or full acre.", "Ownage Group handles land preparation, planting, farm management, harvest and sales.", "The farming team grows potatoes or cassava and provides periodic updates.", "After harvest, produce is sold and your share of earnings is paid into your account.", "You can choose to join another farming cycle after the current one ends."] },
      { title: "Sustainable Development Goals", items: ["SDG 2 – Zero Hunger", "SDG 8 – Decent Work and Economic Growth", "SDG 13 – Climate Action", "SDG 15 – Life on Land"] },
      { title: "How returns are estimated", paragraphs: ["Realistic estimates reflect normal farming and market conditions. Optimistic estimates reflect higher yields, favourable prices and excellent growing conditions. Actual returns depend on harvest performance and market prices."] },
    ],
    returns: [
      { crop: "Potatoes", duration: "5–6 months", estimates: [
        { size: "Per plot", realistic: "₦160,000", optimistic: "₦200,000" },
        { size: "Half acre", realistic: "₦480,000", optimistic: "₦600,000" },
        { size: "Full acre", realistic: "₦1,000,000", optimistic: "₦1,200,000" },
      ] },
      { crop: "Cassava", duration: "12–15 months", estimates: [
        { size: "Per plot", realistic: "₦80,000", optimistic: "₦150,000" },
        { size: "Half acre", realistic: "₦240,000", optimistic: "₦450,000" },
        { size: "Full acre", realistic: "₦520,000", optimistic: "₦640,000" },
      ] },
    ],
    faqs: [
      { question: "Do I own the land after payment?", answer: "Yes. The purchase gives you full ownership after payment is complete." },
      { question: "Can I buy the land without joining the farming programme?", answer: "Yes. You can buy and hold the land without participating in farming." },
      { question: "Who manages the farm and how do returns work?", answer: "Ownage Group manages the farm. Realistic and optimistic estimates describe different scenarios, with final returns based on actual harvest and sales." },
      { question: "Can I inspect the land remotely?", answer: "Yes. Drone footage and virtual tours are available. Ownage Group can also host your representative for an in-person tour." },
      { question: "What happens if yields are poor or pests damage the crops?", answer: "Ownage Group’s policy is to refund 100% of the farming fee if a season fails significantly." },
      { question: "Is the farming fee a one-time payment?", answer: "The farming fee is paid at the start of each new season." },
    ],
  },
];
