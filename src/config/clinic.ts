/**
 * Single source of truth for Child and Wellness Care contact info, URLs, and verification TODOs.
 * Every phone number, email, address, social link, and Google metric is pulled from here.
 */
export const CLINIC_CONFIG = {
  name: "Child and Wellness Care",
  shortName: "Child & Wellness Care",
  tagline: "Pediatric, Neonatal & Family Healthcare Clinic",
  siteUrl: "https://childandwellnesscare.com",
  email: "childandwellnesscare@gmail.com",
  address: {
    line1: "BMC-276, 23/12, behind New Nandy Pharmacy",
    line2: "Noapara, Hatiara, Newtown, Kolkata, West Bengal 700157",
    full: "BMC-276, 23/12, behind New Nandy Pharmacy, Noapara, Hatiara, Newtown, Kolkata, West Bengal 700157",
    streetAddress: "BMC-276, 23/12, behind New Nandy Pharmacy, Noapara, Hatiara, Newtown",
    locality: "Kolkata",
    region: "West Bengal",
    postalCode: "700157",
    country: "IN",
  },
  // TODO: Confirm official primary phone number — website lists 8017315512 & 7076288135; Google Business Profile lists 9007046904.
  phones: {
    primary: {
      raw: "8017315512",
      display: "+91 80173 15512",
      tel: "tel:+918017315512",
      source: "website",
    },
    secondary: {
      raw: "7076288135",
      display: "+91 70762 88135",
      tel: "tel:+917076288135",
      source: "website",
    },
    googleListed: {
      raw: "9007046904",
      display: "+91 90070 46904",
      tel: "tel:+919007046904",
      source: "google",
    },
  },
  // TODO: Confirm which number has WhatsApp enabled for patient bookings.
  whatsapp: {
    number: "918017315512",
    url: "https://wa.me/918017315512?text=Hello%2C%20I%20would%20like%20to%20book%20an%20appointment%20at%20Child%20and%20Wellness%20Care.",
  },
  google: {
    rating: 4.9,
    reviewCount: 395,
    checkedDate: "24 Dec 2026",
    profileUrl: "https://share.google/s8NuqqUVVPfsLTGcA",
  },
  socials: {
    facebook: "https://www.facebook.com/childandwellnesscare",
    youtube: "https://www.youtube.com/@dr-sovana-haque",
    // TODO: Add Instagram URL if the clinic maintains an active profile.
  },
  routes: {
    home: "/",
    about: "https://childandwellnesscare.com/about-us/", // TODO: confirm live About URL before building inner pages
    pediatricServices: "https://childandwellnesscare.com/pediatric-services-in-newtown-kolkata/",
    vaccination: "https://childandwellnesscare.com/child-vaccination-centre-in-newtown-kolkata/",
    adultCare: "https://childandwellnesscare.com/endocrine-and-other/",
    doctors: "https://childandwellnesscare.com/best-child-specialist-in-kolkata/",
    blog: "https://childandwellnesscare.com/blog/",
    gallery: "https://childandwellnesscare.com/gallery/", // TODO: confirm live Gallery URL
    contact: "https://childandwellnesscare.com/contact/", // TODO: confirm live Contact URL
  },
  seo: {
    title: "Emergency Pediatric Care | Best Child Specialist and Neonatologist Consultant",
    description:
      "Need emergency pediatric care in Rajarhat New Town? Consult a Best Child Specialist and Neonatologist Consultant for child health concerns, fever, injuries, allergies, and respiratory issues at Child and Wellness Care.",
    canonical: "https://childandwellnesscare.com/",
  },
  logo: {
    src: "/images/Airbrush-IMAGE-ENHANCER-1770450817854-1770450817854-removebg-preview.png",
    width: 873,
    height: 286,
    alt: "Child and Wellness Care logo",
  },
} as const;
