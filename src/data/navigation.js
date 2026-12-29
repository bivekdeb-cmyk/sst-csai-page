const SITE = "https://www.scaler.com/school-of-technology";

export const TOP_LINKS = [
  ["Our Students", `${SITE}/alum-directory/`],
  ["Campus Tour", "https://www.youtube.com/watch?v=QvZk_ZZniac"],
  ["Hire from us", `${SITE}/hire-from-us`],
  ["Events", `${SITE}/events/`],
  ["Guide", `${SITE}/guide`],
];

export const PROGRAMMES = [
  { title: "CS & AI", text: "4 Year UGP in Computer Science and AI", href: "#top", icon: "code", current: true },
  { title: "AI & Business", text: "4 Year UGP in AI and Business", href: `${SITE}/ai-b`, icon: "buildings" },
];

export const MAIN_LINKS = [
  ["Admission & Fees", "#admissions"],
  ["Faculty", "#people"],
  ["Degree", "#degree"],
  ["Outcomes", "#outcomes"],
  ["Campus Life", "#campus"],
  ["FAQs", "#faq"],
];

export const SECTION_LINKS = [
  ["Highlights", "#highlights"],
  ["Outcomes", "#outcomes"],
  ["Curriculum", "#curriculum"],
  ["Peers", "#peers"],
  ["Faculty", "#people"],
  ["Innovation Lab", "#innovation-lab"],
  ["Campus Life", "#campus"],
  ["Admissions", "#admissions"],
  ["FAQs", "#faq"],
];

// The navbar titles, listed under Explore in the footer.
export const FOOTER_LINKS = [...PROGRAMMES.map(({ title, href }) => [title, href]), ...MAIN_LINKS];
