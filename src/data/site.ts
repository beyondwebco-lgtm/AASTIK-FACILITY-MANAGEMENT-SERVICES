export interface BusinessLocation {
  id: string;
  label: string;
  badge: string;
  cityState: string;
  address: string;
  isPrimary: boolean;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
  mapsSearchUrl: string;
}

const BENGALURU_ADDRESS =
  "#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield, Bangalore – 560066, Karnataka, India.";
const BENGALURU_QUERY =
  "#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield, Bangalore - 560066, Karnataka, India";

const CHITTOOR_ADDRESS =
  "#5-55, Badugumakulapalli, Kenamakulapalle, Chittoor, Andhra Pradesh – 517423, India.";
const CHITTOOR_QUERY =
  "#5-55, Badugumakulapalli, Kenamakulapalle, Chittoor, Andhra Pradesh - 517423, India";

export const BUSINESS_LOCATIONS: BusinessLocation[] = [
  {
    id: "bengaluru",
    label: "Location 01 — Bengaluru, Karnataka",
    badge: "Primary Location",
    cityState: "Bengaluru, Karnataka",
    address: BENGALURU_ADDRESS,
    isPrimary: true,
    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
      BENGALURU_QUERY
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      BENGALURU_QUERY
    )}`,
    mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      BENGALURU_QUERY
    )}`,
  },
  {
    id: "chittoor",
    label: "Location 02 — Chittoor, Andhra Pradesh",
    badge: "Additional Location",
    cityState: "Chittoor, Andhra Pradesh",
    address: CHITTOOR_ADDRESS,
    isPrimary: false,
    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
      CHITTOOR_QUERY
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
    mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
      CHITTOOR_QUERY
    )}`,
    mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      CHITTOOR_QUERY
    )}`,
  },
];

export const SITE_CONFIG = {
  businessName: "Aastik Facility Management Services",
  brandName: "ASK",
  contactPerson: "L. Ramesh Achari",
  designation: "Business Representative",
  phoneDisplay: "+91 72046 51881",
  phoneHref: "tel:+917204651881",
  whatsappNumber: "917204651881",
  whatsappHref: "https://wa.me/917204651881",
  email: "achariramesh150@gmail.com",
  emailHref: "mailto:achariramesh150@gmail.com",
  addressFull: BENGALURU_ADDRESS,
  addressShort:
    "#254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield, Bangalore – 560066.",
  additionalAddressFull: CHITTOOR_ADDRESS,
  locationShort: "Whitefield, Bengaluru",
  mapsSearchUrl: BUSINESS_LOCATIONS[0].mapsSearchUrl,
  mapsDirectionsUrl: BUSINESS_LOCATIONS[0].mapsDirectionsUrl,
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://aastikfacilitymanagement.com",
  designedBy: "Beyond Webco",
} as const;

export const PROPERTY_TYPES = [
  "Residential House",
  "Apartment",
  "Gated Community",
  "Office",
  "Commercial Building",
  "Other",
] as const;

export interface IndustrySegment {
  title: string;
  description: string;
  image: string;
  alt: string;
}

export const INDUSTRY_SEGMENTS: IndustrySegment[] = [
  {
    title: "Residential Apartments",
    description:
      "Common-area upkeep, housekeeping, security support and routine maintenance tailored for apartment communities.",
    image: "/images/industry-apartments.webp",
    alt: "Modern residential apartment complex in Whitefield, Bengaluru",
  },
  {
    title: "Gated Communities",
    description:
      "Integrated outdoor maintenance, security coordination and shared-space care for gated residential layouts.",
    image: "/images/hero-residential.webp",
    alt: "Clean landscaped gated residential community courtyard in Bengaluru",
  },
  {
    title: "Corporate Offices",
    description:
      "Structured workspace housekeeping, carpet care and reception security support for corporate environments.",
    image: "/images/industry-corporate.webp",
    alt: "Modern corporate office workspace in Bengaluru",
  },
  {
    title: "IT Parks",
    description:
      "Consistent facility support, exterior lawn upkeep and hygiene maintenance designed for multi-tenant campuses.",
    image: "/images/hero-commercial.webp",
    alt: "Contemporary glass-and-marble commercial corporate facility in Bengaluru",
  },
  {
    title: "Commercial Buildings",
    description:
      "Day-to-day property upkeep, lobby maintenance and coordinated support for multi-floor commercial premises.",
    image: "/images/service-property-management.webp",
    alt: "Well-maintained modern commercial building entrance and courtyard",
  },
  {
    title: "Retail Stores",
    description:
      "Clean, welcoming customer-facing floors, glass surfaces and back-of-house hygiene for retail outlets.",
    image: "/images/service-housekeeping.webp",
    alt: "Housekeeping staff maintaining spotless surfaces in a bright commercial interior",
  },
  {
    title: "Independent Houses",
    description:
      "Deep cleaning, garden care, carpet shampooing and pest management solutions for private residences.",
    image: "/images/service-deep-cleaning.webp",
    alt: "Residential deep cleaning team detailing a bright modern home interior",
  },
  {
    title: "Property Owners",
    description:
      "Dependable property upkeep, routine inspection coordination and maintenance support for individual owners.",
    image: "/images/service-apartment-maintenance.webp",
    alt: "Maintenance staff inspecting and maintaining residential corridors and common areas",
  },
];

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon: "layers" | "searchCheck" | "users" | "building2" | "messageSquare" | "mapPin";
}

export const WHY_CHOOSE_US: WhyChooseUsItem[] = [
  {
    title: "Comprehensive Facility Solutions",
    description:
      "Access housekeeping, security, gardening, apartment maintenance, property support, pest control, carpet care and deep cleaning under one point of contact.",
    icon: "layers",
  },
  {
    title: "Attention to Detail",
    description:
      "From common corridors and workspaces to landscaped lawns and upholstery, every service area is approached with systematic care.",
    icon: "searchCheck",
  },
  {
    title: "Customer-Focused Approach",
    description:
      "Service plans and schedules are discussed around your property's actual layout, usage patterns and maintenance priorities.",
    icon: "users",
  },
  {
    title: "Residential & Commercial Support",
    description:
      "Solutions structured for independent homes, apartment associations, corporate offices, retail spaces and commercial buildings.",
    icon: "building2",
  },
  {
    title: "Convenient Service Enquiries",
    description:
      "Connect directly with our team by phone, email or WhatsApp to discuss your requirements and request a tailored quotation.",
    icon: "messageSquare",
  },
  {
    title: "Local Bengaluru-Based Business",
    description:
      "Based in Whitefield, Bengaluru, offering accessible communication and local coordination across surrounding neighbourhoods.",
    icon: "mapPin",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  icon: "phoneCall" | "clipboardList" | "fileText" | "checkCircle2";
}

export const HOW_IT_WORKS: ProcessStep[] = [
  {
    step: "01",
    title: "Contact Us",
    description:
      "Share your facility management requirements through phone or WhatsApp.",
    icon: "phoneCall",
  },
  {
    step: "02",
    title: "Discuss Your Requirements",
    description:
      "Discuss your property, service requirements and preferred schedule.",
    icon: "clipboardList",
  },
  {
    step: "03",
    title: "Receive a Quotation",
    description:
      "Request a quotation based on your specific requirements.",
    icon: "fileText",
  },
  {
    step: "04",
    title: "Service Coordination",
    description:
      "Coordinate the agreed services for your property.",
    icon: "checkCircle2",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What facility management services do you provide?",
    answer:
      "Aastik Facility Management Services provides Housekeeping Services, Security Services, Gardening & Landscaping, Apartment Maintenance, Property Management, Pest Control Services, Carpet Shampooing and Residential & Commercial Deep Cleaning.",
  },
  {
    question: "Do you provide residential and commercial cleaning?",
    answer:
      "Yes. We provide routine housekeeping and thorough deep cleaning solutions for independent homes, residential apartments, gated communities, corporate offices, retail stores and commercial buildings.",
  },
  {
    question: "How can I request a quotation?",
    answer:
      "You can request a quotation by completing the enquiry form on this website—which prepares your details for WhatsApp—or by calling +91 72046 51881 or emailing achariramesh150@gmail.com.",
  },
  {
    question: "Do you provide apartment maintenance services?",
    answer:
      "Yes. Our apartment maintenance services cover common-area cleaning, routine upkeep and facility support tailored for residential apartment buildings and gated communities.",
  },
  {
    question: "Can I enquire about multiple services?",
    answer:
      "Yes. You can enquire about a single service or combine multiple services—such as housekeeping, security, gardening and pest control—when discussing your property requirements with our team.",
  },
  {
    question: "Where is your business located?",
    answer:
      "We are located at #254, Near Shiva Temple, Ambedkar Nagar, 7th Cross, Whitefield, Bangalore – 560066, Karnataka, India, serving Whitefield and surrounding areas in Bengaluru.",
  },
  {
    question: "How can I contact your team?",
    answer:
      "You can reach L. Ramesh Achari, Business Representative, directly by phone or WhatsApp at +91 72046 51881, or send an email to achariramesh150@gmail.com.",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption: string;
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "housekeeping",
    title: "Professional Housekeeping",
    category: "Housekeeping",
    caption:
      "Representative view of structured routine housekeeping and surface care in modern commercial spaces.",
    image: "/images/service-housekeeping.webp",
    alt: "Uniformed housekeeping personnel cleaning surfaces in a modern corporate office",
  },
  {
    id: "commercial-office",
    title: "Commercial Office Cleaning",
    category: "Commercial",
    caption:
      "Representative corporate lobby and workspace maintenance focused on clean floors, glass and common zones.",
    image: "/images/hero-commercial.webp",
    alt: "Facility management staff working in a modern commercial building lobby in Bengaluru",
  },
  {
    id: "deep-cleaning",
    title: "Residential Deep Cleaning",
    category: "Deep Cleaning",
    caption:
      "Representative residential deep cleaning covering living spaces, kitchens, fixtures and hard-to-reach areas.",
    image: "/images/service-deep-cleaning.webp",
    alt: "Residential deep cleaning team detailing a bright modern apartment living area",
  },
  {
    id: "security",
    title: "Security Personnel",
    category: "Security",
    caption:
      "Representative uniformed security personnel supporting entry-point monitoring and premises safety.",
    image: "/images/service-security.webp",
    alt: "Uniformed security guard stationed at a modern residential and commercial reception entrance",
  },
  {
    id: "gardening",
    title: "Gardening & Lawn Maintenance",
    category: "Gardening",
    caption:
      "Representative outdoor lawn care, hedge trimming and ornamental plant upkeep for residential and commercial sites.",
    image: "/images/service-gardening.webp",
    alt: "Gardening team maintaining green lawns and hedges at a residential apartment courtyard",
  },
  {
    id: "apartment-common",
    title: "Apartment Common-Area Maintenance",
    category: "Apartments",
    caption:
      "Representative routine upkeep and facility support for apartment corridors, lobbies and shared amenities.",
    image: "/images/service-apartment-maintenance.webp",
    alt: "Apartment maintenance personnel inspecting and maintaining residential common areas",
  },
  {
    id: "carpet-shampooing",
    title: "Carpet Shampooing",
    category: "Carpet Care",
    caption:
      "Representative mechanical carpet shampooing and dust extraction for office floor coverings.",
    image: "/images/service-carpet-shampooing.webp",
    alt: "Technician operating carpet shampooing equipment on commercial office carpet tiles",
  },
  {
    id: "commercial-facility",
    title: "Commercial Facility Maintenance",
    category: "Property Management",
    caption:
      "Representative property supervision and coordinated upkeep across modern residential and commercial premises.",
    image: "/images/service-property-management.webp",
    alt: "Property management supervisor inspecting a clean commercial building courtyard",
  },
];
