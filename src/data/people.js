const mentor = (name) => `/images/sst-mentor-${name}-640.webp`;
const intern = (name) => `/images/sst-ppo-${name}-640.webp`;
const faculty = (name) => `/images/csai-faculty-${name}-640.webp`;

const WHITE = "#FFFFFF";
const GOOGLE = { company: "Google", mark: "/images/mark-lead-google-128.webp", tile: WHITE };
const OPENAI = { company: "OpenAI", mark: "/images/mark-lead-openai-128.webp" };
const WEALTHY = { company: "Wealthy", mark: "/images/sst-mark-wealthy-128.webp" };

export const LEADERS = [
  { name: "Rajan Anandan", role: "Ex-VP South-East Asia", image: mentor("rajan-anandan"), ...GOOGLE },
  { name: "Arvind N", role: "Co-Creator GPT 3 & 4", image: mentor("arvind-n"), ...OPENAI },
  { name: "Varun Mohan", role: "Lead Engineer", image: mentor("varun-mohan"), company: "Google DeepMind", mark: "/images/sst-mark-google-deepmind-128.webp", tile: WHITE },
  { name: "Yash Kumar", role: "Member of Technical Staff", image: mentor("yash-kumar"), ...OPENAI },
  { name: "Akash Saxena", role: "CTPO", image: mentor("akash-saxena"), company: "Viacom18", wordmark: "/images/logos/viacom18.webp" },
  { name: "Rahul Chari", role: "Co-founder", image: mentor("rahul-chari"), company: "PhonePe", mark: "/images/sst-mark-phonepe-128.webp" },
  { name: "Amod Malviya", role: "Ex CTO", image: mentor("amod-malviya"), company: "Flipkart", mark: "/images/mark-flipkart-mark.svg", tile: "#2874F0" },
];

export const INTERNS = [
  { name: "Ananya Srivastava", image: intern("ananya-srivastava"), ...WEALTHY },
  { name: "Shubh Kesharwani", image: intern("shubh-kesharwani"), company: "Tasket", mark: "/images/sst-mark-tasket-128.webp", tile: WHITE },
  { name: "Abhishek Kumar Shah", image: intern("abhishek-kumar-shah"), company: "Emergent", mark: "/images/mark-emergent-128.webp" },
  { name: "Divyanshu Pandey", image: intern("divyanshu-pandey"), company: "Mamaearth", mark: "/images/sst-mark-mamaearth-128.webp", tile: WHITE },
  { name: "Loukik Thatte", image: intern("loukik-thatte"), company: "Manifest AI", mark: "/images/sst-mark-manifest-ai-128.webp", tile: WHITE },
  { name: "Ajai Sharan Velmurugan", image: intern("ajai-sharan-velmurugan"), ...WEALTHY },
  { name: "Siva Rama Gogineni", image: intern("siva-rama-gogineni"), company: "1Pharmacy Network", mark: "/images/sst-mark-1pharmacy-128.webp", tile: WHITE },
  { name: "Ayush Kesharwani", image: intern("ayush-kesharwani"), ...WEALTHY },
].map((person) => ({ role: "3rd Year · Internship + PPO", ...person }));

export const FACULTY = [
  { name: "Kshitij Mishra", role: "Leads faculty · Ex-Snapdeal, IIIT Hyderabad", image: faculty("kshitij-mishra"), company: "Snapdeal", mark: "/images/sst-mark-snapdeal-128.webp", tile: WHITE },
  { name: "Utkarsh Gupta", role: "Ex-Google", image: faculty("utkarsh-gupta"), ...GOOGLE },
  { name: "Anshuman Singh", role: "Co-founder, Scaler · Ex-Meta", image: faculty("anshuman-singh"), company: "Meta", mark: "/images/mark-lead-meta-128.webp", tile: WHITE },
  { name: "Naman Bhalla", role: "Worked on Google · 886+ hours taught", image: faculty("naman-bhalla"), ...GOOGLE },
  { name: "Shivank Agrawal", role: "Worked on Oracle DB · 1629+ hours taught", image: faculty("shivank-agrawal"), company: "Microsoft", mark: "/images/sst-mark-microsoft.svg", tile: WHITE },
];

const slide = (n) => `/images/slide-4_3-${n}-960.webp`;
export const STUDENT_STORIES = [
  {
    title: "₹25L Samsung grant",
    by: "Tushar Shaw · Percevia",
    text: "Chosen from 20,000+ entries, Tushar Shaw is building Percevia, AI glasses for the visually impaired.",
    image: slide(2),
    focus: "50% 4%",
  },
  {
    title: "PM intern at Fam",
    by: "Shruti Verma",
    text: "Shruti Verma is a product management intern at Fam.",
    image: "/images/sst-story-shruti-verma-960.webp",
    focus: "50% 14%",
  },
  {
    title: "Y Combinator, ₹5 Cr raised",
    by: "Naga Chaitanya",
    text: "Took his startup into Y Combinator in his final year, after interning at a YC startup in San Francisco.",
    image: slide(7),
    focus: "50% 14%",
  },
  {
    title: "₹2L a month in Singapore",
    by: "Sourashish Sarkar",
    text: "Sourashish Sarkar landed a global internship in his second year.",
    image: slide(5),
    focus: "50% 12%",
  },
  {
    title: "First SST student at Apple",
    by: "Krishna Patidar",
    text: "Krishna Patidar made the Apple Developer Academy in Year 2.",
    image: slide(3),
    focus: "50% 14%",
  },
  {
    title: "Full-time in Dubai",
    by: "Aditya Singh · AiStudio",
    text: "Aditya Singh is a forward deployed engineer at AiStudio, featured in Forbes India.",
    logo: [null, "AiStudio"],
  },
  {
    title: "₹44 LPA at Rippling",
    by: "Pradyut Fogla · Rippling",
    text: "Pradyut Fogla turned an internship into an SDE-1 offer.",
    logo: ["rippling", "Rippling"],
  },
  {
    title: "Google SWE internship",
    by: "Abdullah Danish · Google",
    text: "Abdullah Danish interns at Google in summer 2027.",
    logo: ["google", "Google"],
  },
  {
    title: "Data Science interns at CRED",
    by: "Suraj Kumar and Yash Athwani",
    text: "₹44 LPA on conversion.",
    logo: ["cred", "CRED"],
  },
];

const peer = (name) => `/images/sst-peer-${name}-960.webp`;
export const PEERS = [
  {
    title: "Karthikeya",
    by: "JEE 98.8%",
    text: "Currently building a cybersecurity tool “Raptor” which amassed great media attention on X",
    image: peer("karthikeya"),
  },
  {
    title: "Anurag Jha",
    by: "IIT BHU Offer",
    text: "Working on AI powered voice automation tool. Also got a chance to pitch at YCombinator",
    image: peer("anurag-jha"),
  },
  {
    title: "Sourashish Sarkar",
    by: "JU, IISER Offer",
    text: "Internship in Singapore with stipend 2 lakhs / month. Building his own startup Delta",
    image: peer("sourashish-sarkar"),
  },
];
