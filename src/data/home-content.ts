/**
 * Real content scraped strictly from https://childandwellnesscare.com/
 * Source snapshots live in /content/*.json. No invented reviews, fees, awards, or claims.
 */

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  imagePosition?: string;
  href: string;
  accentBg: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "opd-consultation",
    index: "01",
    title: "OPD Consultation",
    category: "Pediatric Care",
    description:
      "Routine check-ups, diagnosis, and compassionate management of common childhood illnesses — fever, cough, cold, and infections — with Dr. Sovana Hoque.",
    highlights: ["Well-child visits", "Infectious diseases", "Developmental checks"],
    image: "/images/roland-samuel-12.jpg",
    imageAlt: "Dr. Sovana Hoque smiling with a young child during an OPD consultation",
    imagePosition: "object-[50%_20%]",
    href: "https://childandwellnesscare.com/pediatric-services-in-newtown-kolkata/",
    accentBg: "bg-[#BFE3F5]/35",
  },
  {
    id: "vaccination",
    index: "02",
    title: "Vaccination",
    category: "WHO & IAP Guidelines",
    description:
      "Safe, gentle immunization for children, adolescents, and adults under strict cold chain compliance with complete digital immunization records.",
    highlights: ["Strict cold chain", "Digital records", "Booster & catch-up"],
    image: "/images/Mam.png",
    imageAlt: "Dr. Sovana Hoque with parents and their baby at Child and Wellness Care",
    imagePosition: "object-[50%_25%]",
    href: "https://childandwellnesscare.com/child-vaccination-centre-in-newtown-kolkata/",
    accentBg: "bg-[#D9F2E6]/50",
  },
  {
    id: "newborn-neonatal",
    index: "03",
    title: "Newborn & Neonatal Care",
    category: "First Days of Life",
    description:
      "Specialized neonatology from the first hour of birth — premature and high-risk newborn management, jaundice treatment, breastfeeding and lactation support.",
    highlights: ["High-risk newborns", "Lactation counseling", "Jaundice & feeding care"],
    image: "/images/Newtown-2.jpg",
    imageAlt: "Dr. Sovana Hoque providing neonatal care to a newborn baby",
    imagePosition: "object-[50%_25%]",
    href: "https://childandwellnesscare.com/pediatric-services-in-newtown-kolkata/",
    accentBg: "bg-[#BFE3F5]/40",
  },
  {
    id: "critical-emergency",
    index: "04",
    title: "Critical & Emergency Care",
    category: "Urgent Support",
    description:
      "Immediate, specialized pediatric care for unexpected illnesses and accidents — high fever, respiratory issues, injuries, and allergic reactions — without long hospital waits.",
    highlights: ["High fever care", "Respiratory distress", "Injuries & allergies"],
    image: "/images/imgi_11_emergency-and-critical-care.jpeg",
    imageAlt: "Pulse oximeter monitoring during urgent medical care",
    imagePosition: "object-center",
    href: "https://childandwellnesscare.com/pediatric-services-in-newtown-kolkata/",
    accentBg: "bg-[#FF8A70]/15",
  },
  {
    id: "nutrition",
    index: "05",
    title: "Growth & Nutrition",
    category: "Holistic Development",
    description:
      "Meal schedules, energy-density and adequate-protein food plans, vitamin and mineral guidance, weight monitoring, and diet alterations tailored to your child.",
    highlights: ["Growth monitoring", "Meal planning", "Weight & vitamin tracking"],
    image: "/images/Child-Care-01.jpg",
    imageAlt: "Dr. Sovana Hoque with a young boy beside a clinic growth chart",
    imagePosition: "object-[50%_20%]",
    href: "https://childandwellnesscare.com/pediatric-services-in-newtown-kolkata/",
    accentBg: "bg-[#D9F2E6]/55",
  },
  {
    id: "adult-medicine",
    index: "06",
    title: "Adult Medicine",
    category: "Internal Medicine",
    description:
      "Complete adult healthcare by Dr. Murshed Alam covering diabetes, hypertension, thyroid, respiratory diseases, cardiology, and gastrointestinal concerns.",
    highlights: ["Diabetes & thyroid", "Heart & lungs care", "Gastro & BP care"],
    image: "/images/imgi_6_Bloof-pressure-and-hypertension.jpeg",
    imageAlt: "Blood pressure monitoring for adult internal medicine care",
    imagePosition: "object-center",
    href: "https://childandwellnesscare.com/endocrine-and-other/",
    accentBg: "bg-[#BFE3F5]/30",
  },
];

export interface GrowthStage {
  id: string;
  stage: string;
  ageRange: string;
  title: string;
  summary: string;
  items: string[];
  tint: string;
  dotColor: string;
}

export const GROWTH_STAGES: GrowthStage[] = [
  {
    id: "newborn",
    stage: "01 · Newborn",
    ageRange: "First weeks of life",
    title: "Gentle transition from hospital to home",
    summary:
      "The first few weeks of a newborn baby are the most critical period of development. We guide new parents with assurance and specialized neonatal care.",
    items: [
      "Post-delivery check-ups and high-risk newborn care",
      "Premature baby care and immunization from the first hour of birth",
      "Breastfeeding and lactation counseling",
      "Management of jaundice, feeding problems, and neonatal infections",
    ],
    tint: "bg-[#EDF8F3]/95 border-[#1C8C8C]/22",
    dotColor: "#1C8C8C",
  },
  {
    id: "infant",
    stage: "02 · Infant",
    ageRange: "Growing months",
    title: "Milestones, immunization, and nourishment",
    summary:
      "Regular well-baby visits build a strong foundation through timely vaccines, feeding support, and attentive milestone tracking.",
    items: [
      "Routine growth and developmental monitoring",
      "Complete immunization schedule as per WHO and IAP guidelines",
      "Nutritional advice and feeding support for infants",
      "Parental counselling on baby care, sleep, and hygiene",
    ],
    tint: "bg-[#EAF4FB]/95 border-[#143A5A]/12",
    dotColor: "#5AAED8",
  },
  {
    id: "child",
    stage: "03 · Child",
    ageRange: "Early & school years",
    title: "Proactive health, nutrition, and early support",
    summary:
      "As curiosity grows, preventive check-ups, balanced meal plans, and early developmental assessments keep every child thriving.",
    items: [
      "Management of fever, cough, cold, and infectious diseases",
      "Food allergies, intolerances, and gastrointestinal concerns",
      "Personalized meal schedules with protein, vitamins, and minerals",
      "Developmental assessments and early intervention guidance",
    ],
    tint: "bg-white/96 border-[#1C8C8C]/20",
    dotColor: "#FF8A70",
  },
  {
    id: "teen",
    stage: "04 · Teen",
    ageRange: "Adolescence",
    title: "Confident care into young adulthood",
    summary:
      "Dedicated adolescent care supports physical growth, preventive immunization, and age-appropriate health guidance.",
    items: [
      "Adolescent vaccination including HPV, Typhoid, and Flu as advised",
      "Iron-folic acid supplementation for adolescents",
      "Adolescent gynae concerns and nutritional monitoring",
      "Smooth family transition alongside Dr. Murshed Alam's adult care",
    ],
    tint: "bg-[#EFF9F4]/95 border-[#143A5A]/12",
    dotColor: "#143A5A",
  },
];

export interface DoctorProfile {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  photo: string;
  photoAlt: string;
  photoPosition?: string;
  bio: string;
  focusAreas: string[];
  moreHref: string;
}

export const DOCTORS: DoctorProfile[] = [
  {
    id: "dr-sovana-hoque",
    name: "Dr. Sovana Hoque",
    role: "Pediatrician & Neonatologist Consultant",
    qualifications: "MBBS, MD (Pediatrics)",
    experience: "17+ years",
    photo: "/images/doctors/dr-sovana-hoque-studio.png",
    photoAlt: "Portrait of Dr. Sovana Hoque, Pediatrician and Neonatologist in Newtown, Kolkata",
    photoPosition: "object-[50%_18%]",
    bio: "Kolkata-based Dr. Sovana Hoque is a trusted child specialist in Newtown, Kolkata, specialising in Pediatrics. With 17+ years of experience and work across several reputed hospitals, she focuses on comprehensive, compassionate care for newborns, infants, children, and adolescents — and has been professionally active in child wellness programs.",
    focusAreas: [
      "Newborn & Neonatal Care",
      "Child Vaccination (WHO & IAP)",
      "Growth, Nutrition & Development",
      "Pediatric Emergency Care",
    ],
    moreHref: "https://childandwellnesscare.com/best-child-specialist-in-kolkata/",
  },
  {
    id: "dr-murshed-alam",
    name: "Dr. Murshed Alam",
    role: "Medicine Specialist",
    qualifications: "MBBS, DMRD (Radio), MD (Medicine)",
    experience: "18+ years",
    photo: "/images/doctors/dr-murshed-alam-studio.png",
    photoAlt: "Studio portrait of Dr. Murshed Alam, Medicine Specialist",
    photoPosition: "object-top",
    bio: "Dr. Murshed Alam is an experienced Medicine Specialist based in Kolkata with 18+ years in internal medicine. Known for accurate clinical judgment and a patient-centered approach, he has served in reputed hospitals and provides comprehensive care for diabetes, hypertension, thyroid, heart, lung, and digestive conditions.",
    focusAreas: [
      "Diabetes & Endocrine Care",
      "Heart Care & Hypertension",
      "Pulmonology & Respiratory Care",
      "Gastrointestinal Medicine",
    ],
    moreHref: "https://childandwellnesscare.com/endocrine-and-other/",
  },
];

export const VACCINES_CORE = [
  "Diphtheria",
  "Tetanus",
  "Acellular Pertussis (DTaP)",
  "Haemophilus influenzae",
  "Measles",
  "Hepatitis B (HepB)",
  "Mumps",
] as const;

export const VACCINES_ADDITIONAL = [
  "Rotavirus",
  "Pneumococcal Conjugate (PCV)",
  "MMR",
  "Varicella",
  "Hepatitis A",
  "Typhoid",
  "Flu (Influenza)",
  "HPV",
  "COVID-19",
] as const;

export const VACCINATION_PILLARS = [
  {
    title: "Expert Administration",
    detail: "Vaccines administered by experienced pediatric professionals in a calm, child-friendly environment.",
  },
  {
    title: "Strict Cold Chain Compliance",
    detail: "Rigorous storage protocols maintained to protect vaccine potency and safety.",
  },
  {
    title: "Complete Digital Records",
    detail: "Detailed immunization records to help parents stay on track with boosters and catch-up schedules.",
  },
  {
    title: "Comfort & Aftercare",
    detail: "Gentle techniques to minimize discomfort, plus post-vaccination guidance for mild side effects.",
  },
] as const;

export const URGENT_SIGNS = [
  {
    id: "fever",
    title: "High Fever",
    description:
      "Persistent or rapidly rising fever needing prompt evaluation by a pediatric specialist.",
  },
  {
    id: "breathing",
    title: "Breathing Trouble",
    description:
      "Rapid breathing, wheezing, chest tightness, or difficulty catching breath.",
  },
  {
    id: "injuries",
    title: "Injuries",
    description:
      "Unexpected falls, bumps, or cuts in infants and children requiring immediate attention.",
  },
  {
    id: "allergies",
    title: "Allergic Reactions",
    description:
      "Sudden rashes, swelling, or adverse reactions needing timely medical assessment.",
  },
] as const;

export interface GoogleReview {
  id: string;
  author: string;
  meta: string;
  relativeDate: string;
  text: string;
  truncated?: boolean;
}

/**
 * Verbatim transcriptions of the 5 real Google review screenshots embedded on
 * https://childandwellnesscare.com/ (public/images/*_processed-scaled.jpg).
 * Do NOT modify wording; truncated screenshots preserve ellipsis.
 */
export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    id: "belal",
    author: "Mr&Mrs Belal",
    meta: "4 reviews · Google",
    relativeDate: "2 months ago",
    text: "Child and Wellness Care has been a blessing for us. Dr. Sovana Haque treats every child with so much love and patience. Her calm nature, quick diagnosis, and detailed explanations make parents feel completely at ease. She is always available for guidance, and her treatment has helped my child recover...",
    truncated: true,
  },
  {
    id: "sanzida",
    author: "Sanzida Khatun",
    meta: "1 review · Google",
    relativeDate: "a month ago",
    text: "very clean and baby friendly clinic, my child love to go there, mostly i visited her for vaccination service for my kids for last 1 year and its a quiet good experience, dr Sovana mam and her Assistant is too good highly recomended",
  },
  {
    id: "moumita",
    author: "Moumita Saha",
    meta: "6 reviews · Google",
    relativeDate: "2 months ago",
    text: "Very caring and experienced doctor, all children’s of my family under her hand , I personally recommend all mothers for this clinic and dr Sovana Di mam",
  },
  {
    id: "subash",
    author: "Subash Gain",
    meta: "1 review · Google",
    relativeDate: "2 weeks ago",
    text: "She is my pediatric doctor from very first day, always helping me in any problem, very good diagnosis and treatment",
  },
  {
    id: "sahjahan",
    author: "Md Sahjahan Biswas",
    meta: "1 review · 4 photos · Google",
    relativeDate: "2 months ago",
    text: "Dr sovana madam is very kind and good doctor with a very good clinical eye, I visited there following google search, and really it was a very good experience, I'm seeing the doctor for my babies health care vaccination ect, overall I'm very ...",
    truncated: true,
  },
];

export interface ChamberLocation {
  id: string;
  name: string;
  badge?: string;
  logo: string;
  logoAlt: string;
  address: string;
  schedule: string;
  mapEmbedUrl: string;
  mapLinkUrl: string;
  todo?: string;
}

export const CHAMBERS: ChamberLocation[] = [
  {
    id: "main-clinic",
    name: "Child and Wellness Care",
    badge: "Primary Clinic",
    logo: "/images/Airbrush-IMAGE-ENHANCER-1770450817854-1770450817854-removebg-preview.png",
    logoAlt: "Child and Wellness Care logo",
    address:
      "BMC-276, 23/12, behind New Nandy Pharmacy, Noapara, Hatiara, Newtown, Kolkata, West Bengal 700157",
    schedule: "TODO: Confirm clinic days & consultation hours",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Child%20and%20Wellness%20Care%2C%20BMC-276%2C%2023%2F12%2C%20behind%20New%20Nandy%20Pharmacy%2C%20Noapara%2C%20Hatiara%2C%20Newtown%2C%20Kolkata%2C%20West%20Bengal%20700157&t=m&z=14&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Child+and+Wellness+Care+BMC-276+23%2F12+behind+New+Nandy+Pharmacy+Noapara+Hatiara+Newtown+Kolkata+700157",
    todo: "Days and hours not listed on the live website.",
  },
  {
    id: "charnock",
    name: "Charnock Hospital",
    logo: "/images/imgi_15_charnok-1.jpeg",
    logoAlt: "Charnock Hospital logo",
    address:
      "BMC 195, Biswa Bangla Sarani, Dhalipara, Tegharia, Newtown, Kolkata, West Bengal 700157",
    schedule: "Mon, Wed, Fri: With Appointment",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Charnock%20Hospital%2C%20BMC%20195%2C%20Biswa%20Bangla%20Sarani%2C%20Dhalipara%2C%20Tegharia%2C%20Newtown%2C%20Kolkata%2C%20West%20Bengal%20700157&t=m&z=14&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Charnock+Hospital+BMC+195+Biswa+Bangla+Sarani+Tegharia+Newtown+Kolkata+700157",
  },
  {
    id: "apollo-baguiati",
    name: "Apollo Clinic Baguiati",
    logo: "/images/image_2026-02-17_123032658.png",
    logoAlt: "Apollo Clinic Baguiati logo",
    address:
      "Identity, Jessore Rd, Amarpalli, South Dumdum, West Bengal 700055",
    schedule: "Tue, Thu, Sat: 5–6 pm",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Apollo%20Clinic%20Baguiati%2C%20KNOWN%20AS%20%281%2C%20BLOCK%20NO-BB%2C%2020%2F1303%2C%2020%2F1303%29%2C%2026%2C%20Krishnapur%2C%20Narayantala%2C%20Kolkata%2C%20West%20Bengal%20700101&t=m&z=15&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Apollo+Clinic+Baguiati+Kolkata",
    todo: "Live site text address (Jessore Rd, 700055) differs from its map embed query (Krishnapur, Narayantala, 700101).",
  },
  {
    id: "suraksha",
    name: "Suraksha Diagnostics",
    logo: "/images/imgi_10_Suraksha-Sovana-1.jpg",
    logoAlt: "Suraksha Diagnostics logo",
    address:
      "Premises No. 1, Khudiram Bose Sarani Mall Road, Shop No. 3, Ground Floor, Saltee Plaza, North Dumdum, West Bengal 700080",
    schedule: "Mon, Wed, Fri: With Appointment",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Suraksha%20Diagnostics%2C%20Premises%20No.%201%20%2C%20Khudiram%20Bose%20Sarani%20Mall%20Road%20Shop%20No.%203%2C%20Ground%20Floor%2C%20Saltee%20Plaza%2C%20North%20Dumdum%2C%20West%20Bengal%20700080&t=m&z=14&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=Suraksha+Diagnostics+Saltee+Plaza+Mall+Road+North+Dumdum+700080",
  },
  {
    id: "nidaan",
    name: "NIDAAN Clinic",
    logo: "/images/imgi_9_Nidaan-Clinic-Sovana.jpeg",
    logoAlt: "NIDAAN Clinic logo",
    address:
      "Rajarhat Police Station, Naipukur SRCM Rd, Reekjoyoni, Kolkata 700135",
    schedule: "Mon, Wed, Fri: 5–6 pm (With Appointment)",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=NIDAAN%20Clinic%2C%20Nidaan%20polyclinic%20and%20diagnostic%20centre%2C%20JFHP%2BM39%20Swapneer%20Apartment%2C%20Naipukur%2C%20Kolkata%2C%20West%20Bengal%20700135%2C%20India&t=m&z=15&output=embed&iwloc=near",
    mapLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=NIDAAN+polyclinic+and+diagnostic+centre+Naipukur+Kolkata+700135",
  },
];

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  displayDate: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  url: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "proactive-healthcare",
    title: "Growing Up Healthy: The Importance of Proactive Healthcare for Kids",
    date: "2026-09-15",
    displayDate: "September 15, 2026",
    excerpt:
      "Becoming a parent is an incredibly joyous and challenging experience in equal measure. Questions concerning how to track development stages, what to feed your baby, and when to take him or her for vaccinations...",
    image: "/images/editorial/care-journal-feature.png",
    imageAlt: "A pediatrician sharing a child health guide with a parent and child",
    url: "https://childandwellnesscare.com/growing-up-healthy-the-importance-of-proactive-healthcare-for-kids-by-the-best-child-specialist-in-kolkata/",
  },
  {
    id: "nurturing-tomorrow",
    title: "Nurturing Tomorrow: The Best Way to Ensure Holistic Well-Being of Your Little One!",
    date: "2026-06-23",
    displayDate: "June 23, 2026",
    excerpt:
      "At Child & Wellness Care, we understand that parenting comes with its unique blend of heart-wrenching challenges and moments of utter joy. As our little babies take their very first breath and become energetic...",
    image: "/images/ChatGPT-Image-Jun-23-2026-12_03_17-PM.png",
    imageAlt: "Nurturing Tomorrow: holistic well-being article cover",
    url: "https://childandwellnesscare.com/nurturing-tomorrow-the-best-way-to-ensure-holistic-well-being-of-your-little-one/",
  },
  {
    id: "seasonal-flu",
    title: "Seasonal Flu: Symptoms and When to Call a Doctor",
    date: "2026-02-09",
    displayDate: "February 9, 2026",
    excerpt:
      "Seasonal Flu is a common respiratory infection caused by human seasonal influenza viruses. It is different from avian influenza, which normally affects birds and poultry...",
    image: "/images/image_2026-02-09_151919321.png",
    imageAlt: "Seasonal flu symptoms and when to call a doctor",
    url: "https://childandwellnesscare.com/seasonal-flu-symptoms-and-when-to-call-a-doctor-dr-sovana-hoque-the-best-child-specialist-in-kolkata/",
  },
];

export const MARQUEE_ITEMS = [
  "Vaccination",
  "Newborn Care",
  "Growth & Nutrition",
  "Child Development",
  "Emergency Care",
] as const;
