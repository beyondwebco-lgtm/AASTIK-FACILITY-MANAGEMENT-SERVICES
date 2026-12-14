export type ServiceIconName =
  | "sparkles"
  | "shieldCheck"
  | "trees"
  | "building"
  | "clipboardCheck"
  | "bugOff"
  | "sprayCan"
  | "home";

export interface ServiceItem {
  slug: string;
  title: string;
  navTitle: string;
  shortDescription: string;
  heroSubtitle: string;
  overview: string;
  image: string;
  alt: string;
  icon: ServiceIconName;
  seoTitle: string;
  seoDescription: string;
  scopePoints: string[];
  suitableFor: string[];
  processNotes: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: "housekeeping",
    title: "Housekeeping Services",
    navTitle: "Housekeeping Services",
    shortDescription:
      "Professional routine cleaning and housekeeping solutions for offices, residential communities and commercial establishments.",
    heroSubtitle:
      "Structured daily and scheduled housekeeping tailored for modern workplaces, residential complexes and commercial premises in Whitefield and Bengaluru.",
    overview:
      "Clean, well-kept interiors create a welcoming environment for residents, employees and visitors alike. Aastik Facility Management Services offers organised housekeeping services designed around your property's footfall, layout and routine upkeep needs.",
    image: "/images/service-housekeeping.webp",
    alt: "Uniformed housekeeping staff cleaning surfaces in a modern Bengaluru office",
    icon: "sparkles",
    seoTitle:
      "Housekeeping Services in Whitefield, Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Professional housekeeping services in Whitefield, Bangalore for offices, residential apartments and commercial buildings. Contact Aastik Facility Management Services for a quotation.",
    scopePoints: [
      "Daily sweeping, mopping and floor care for lobbies, corridors and workspaces",
      "Dusting and wiping of workstations, reception desks, glass partitions and common furniture",
      "Restroom cleaning, replenishment checks and hygiene upkeep",
      "Pantry, break-area and common utility space cleaning",
      "Waste collection and orderly disposal to designated collection points",
      "Scheduled common-area upkeep for residential and commercial premises",
    ],
    suitableFor: [
      "Corporate Offices",
      "IT Parks",
      "Residential Apartments",
      "Retail Stores",
      "Commercial Buildings",
    ],
    processNotes: [
      "Share your property area, premises type and preferred housekeeping schedule.",
      "Discuss staffing requirements and routine cleaning checklists with our team.",
      "Receive a clear quotation aligned with your property's maintenance scope.",
    ],
  },
  {
    slug: "security",
    title: "Security Services",
    navTitle: "Security Services",
    shortDescription:
      "Security personnel solutions designed to support the safety and protection of residential and commercial premises.",
    heroSubtitle:
      "Dependable uniformed security personnel supporting orderly access monitoring and premises vigilance across Bengaluru.",
    overview:
      "Effective premises management relies on attentive front-line presence and disciplined entry-point coordination. We provide security personnel solutions to help residential communities, offices and commercial buildings maintain organised visitor flow and perimeter awareness.",
    image: "/images/service-security.webp",
    alt: "Uniformed security personnel stationed at a modern building entrance in Bengaluru",
    icon: "shieldCheck",
    seoTitle:
      "Security Services in Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Security personnel solutions in Whitefield and Bangalore for residential apartments, gated communities, corporate offices and commercial buildings. Request a quotation.",
    scopePoints: [
      "Main gate and reception access monitoring for visitors and deliveries",
      "Visitor register upkeep and entry coordination protocols",
      "Regular perimeter and common-area rounds across residential or commercial sites",
      "Parking area coordination and vehicle entry assistance",
      "Uniformed front-desk presence aligned with property guidelines",
      "Coordination with property management representatives on site observations",
    ],
    suitableFor: [
      "Residential Apartments",
      "Gated Communities",
      "Corporate Offices",
      "Commercial Buildings",
      "Retail Stores",
    ],
    processNotes: [
      "Outline your property entry points, shift coverage needs and site layout.",
      "Discuss deployment preferences and reporting procedures directly with our representative.",
      "Request a tailored quotation for your residential or commercial site.",
    ],
  },
  {
    slug: "gardening",
    title: "Gardening & Landscaping",
    navTitle: "Gardening & Landscaping",
    shortDescription:
      "Garden maintenance, lawn care, plant care and outdoor space maintenance solutions.",
    heroSubtitle:
      "Routine lawn care, plant upkeep and outdoor greenery maintenance for residential communities, IT campuses and private homes in Whitefield and Bengaluru.",
    overview:
      "Healthy lawns, neatly trimmed hedges and cared-for planters enhance the appearance and comfort of any residential or commercial property. Our gardening and landscaping services support ongoing outdoor upkeep across every season in Bengaluru.",
    image: "/images/service-gardening.webp",
    alt: "Gardening staff maintaining green lawns and ornamental plants at a Bengaluru property",
    icon: "trees",
    seoTitle:
      "Gardening Services in Whitefield, Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Gardening and landscaping maintenance services in Whitefield, Bangalore for apartments, gated communities, offices and independent houses. Enquire today.",
    scopePoints: [
      "Lawn mowing, edging and routine turf maintenance",
      "Pruning and shaping of hedges, shrubs and ornamental plants",
      "Watering schedules, weeding and soil bed upkeep",
      "Indoor potted plant care for lobbies, receptions and office corridors",
      "Seasonal leaf clearing and outdoor pathway tidiness",
      "General upkeep of landscaped courtyards and garden borders",
    ],
    suitableFor: [
      "Gated Communities",
      "Residential Apartments",
      "IT Parks",
      "Independent Houses",
      "Corporate Offices",
    ],
    processNotes: [
      "Tell us about your garden size, lawn areas and indoor or outdoor plant zones.",
      "Choose between recurring maintenance visits or periodic garden clean-up support.",
      "Receive a customised quotation suited to your outdoor spaces.",
    ],
  },
  {
    slug: "apartment-maintenance",
    title: "Apartment Maintenance",
    navTitle: "Apartment Maintenance",
    shortDescription:
      "Common-area cleaning, routine maintenance and facility support for residential apartments and communities.",
    heroSubtitle:
      "Dedicated common-area care and routine facility coordination for apartment associations and residential communities in Bengaluru.",
    overview:
      "Residential apartment buildings depend on consistent care across lobbies, staircases, basements, lifts and shared amenities. Aastik Facility Management Services supports apartment communities in Whitefield and across Bengaluru with practical, organised upkeep.",
    image: "/images/service-apartment-maintenance.webp",
    alt: "Apartment maintenance personnel inspecting and maintaining a residential apartment common corridor",
    icon: "building",
    seoTitle:
      "Apartment Maintenance Services in Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Common-area cleaning, routine upkeep and facility support for residential apartments in Whitefield and Bangalore. Contact Aastik Facility Management Services.",
    scopePoints: [
      "Sweeping, mopping and upkeep of lobbies, lift areas, staircases and corridors",
      "Basement parking and driveway tidiness and routine clearing",
      "Clubhouse, terrace and shared amenity space cleaning",
      "Routine visual inspection and reporting of common-area upkeep needs",
      "Coordination of housekeeping, gardening and pest control schedules",
      "Garbage room tidiness and waste movement to collection zones",
    ],
    suitableFor: [
      "Residential Apartments",
      "Gated Communities",
      "Property Owners",
    ],
    processNotes: [
      "Share your apartment block count, common-area scope and association preferences.",
      "Discuss combined support options including housekeeping, security and gardening.",
      "Request a clear quotation for your residential community.",
    ],
  },
  {
    slug: "property-management",
    title: "Property Management",
    navTitle: "Property Management",
    shortDescription:
      "Property upkeep, maintenance coordination and day-to-day facility management support.",
    heroSubtitle:
      "Structured property upkeep and maintenance coordination for residential owners, commercial buildings and workplaces in Whitefield and Bengaluru.",
    overview:
      "Managing a residential or commercial property requires regular supervision and coordinated maintenance across cleaning, outdoor spaces and general upkeep. We assist property owners and facility stakeholders with reliable day-to-day coordination.",
    image: "/images/service-property-management.webp",
    alt: "Property management supervisor inspecting a clean commercial building courtyard in Bengaluru",
    icon: "clipboardCheck",
    seoTitle:
      "Property Management Services in Whitefield, Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Property upkeep, maintenance coordination and facility management support in Whitefield, Bangalore for property owners and commercial buildings.",
    scopePoints: [
      "Routine property condition checks and common-area oversight",
      "Coordination of scheduled cleaning, deep cleaning and pest management",
      "Supervision of exterior upkeep, garden care and entrance cleanliness",
      "Single-point communication for day-to-day maintenance requirements",
      "Preparation and upkeep support for vacant or occupied premises",
      "Structured task coordination tailored for owners and building managers",
    ],
    suitableFor: [
      "Property Owners",
      "Commercial Buildings",
      "Residential Apartments",
      "Independent Houses",
      "Corporate Offices",
    ],
    processNotes: [
      "Describe your property type, location and ongoing maintenance goals.",
      "Discuss routine inspection intervals and coordinated service requirements.",
      "Receive a straightforward quotation based on your property's needs.",
    ],
  },
  {
    slug: "pest-control",
    title: "Pest Control Services",
    navTitle: "Pest Control Services",
    shortDescription:
      "Pest management solutions for residential and commercial environments.",
    heroSubtitle:
      "Targeted pest management treatments designed for homes, apartments, offices, retail spaces and commercial premises in Bengaluru.",
    overview:
      "Unwanted pests disrupt hygiene and comfort in both residential and workplace settings. Our pest control services focus on clean, methodical inspection and treatment across kitchens, storerooms, basements, offices and common areas.",
    image: "/images/service-pest-control.webp",
    alt: "Pest control technician conducting a tidy perimeter inspection in a modern property",
    icon: "bugOff",
    seoTitle:
      "Pest Control Services in Whitefield, Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Residential and commercial pest control services in Whitefield, Bangalore. Enquire with Aastik Facility Management Services for a customised quotation.",
    scopePoints: [
      "Perimeter and interior inspection to identify common entry and nesting zones",
      "Targeted treatment for kitchens, utility corners, drains and storage areas",
      "Residential apartment and independent home pest management visits",
      "Commercial office, pantry and retail outlet pest control support",
      "Common-area and basement treatment for apartment communities",
      "Scheduled follow-up coordination based on site requirements",
    ],
    suitableFor: [
      "Independent Houses",
      "Residential Apartments",
      "Corporate Offices",
      "Retail Stores",
      "Commercial Buildings",
    ],
    processNotes: [
      "Share the property size, type and specific pest concerns you are experiencing.",
      "Discuss convenient scheduling with minimal disruption to occupants or staff.",
      "Request a quotation for single-visit or recurring pest management.",
    ],
  },
  {
    slug: "carpet-shampooing",
    title: "Carpet Shampooing",
    navTitle: "Carpet Shampooing",
    shortDescription:
      "Professional carpet cleaning and shampooing to help remove accumulated dirt, stains and dust.",
    heroSubtitle:
      "Deep extraction carpet shampooing for corporate offices, commercial corridors, hospitality areas and homes across Bengaluru.",
    overview:
      "High-traffic carpets trap fine dust, allergens and surface stains over time that routine vacuuming cannot fully lift. Our carpet shampooing service helps refresh office carpet tiles, rugs and carpeted spaces cleanly and thoroughly.",
    image: "/images/service-carpet-shampooing.webp",
    alt: "Technician operating carpet shampooing equipment on commercial office carpet tiles",
    icon: "sprayCan",
    seoTitle:
      "Carpet Cleaning Services in Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Professional carpet cleaning and shampooing services in Whitefield and Bangalore for corporate offices, commercial buildings and homes. Contact us for a quote.",
    scopePoints: [
      "Pre-vacuuming to loosen dry dust and surface debris from carpet fibres",
      "Targeted pre-treatment on high-traffic walkways and visible spots",
      "Mechanical shampooing and moisture extraction for thorough cleaning",
      "Edge and corner detailing along workstations and partitions",
      "Suitable for modular office carpet tiles, wall-to-wall carpets and area rugs",
      "Scheduled off-peak or weekend coordination for busy offices",
    ],
    suitableFor: [
      "Corporate Offices",
      "IT Parks",
      "Commercial Buildings",
      "Independent Houses",
      "Residential Apartments",
    ],
    processNotes: [
      "Provide an approximate carpet area and property location in Bengaluru.",
      "Confirm whether the space is an active office or residential interior.",
      "Receive a quotation and coordinate a convenient cleaning slot.",
    ],
  },
  {
    slug: "deep-cleaning",
    title: "Residential & Commercial Deep Cleaning",
    navTitle: "Deep Cleaning",
    shortDescription:
      "Thorough cleaning solutions for homes, apartments, offices and commercial spaces.",
    heroSubtitle:
      "Detailed top-to-bottom cleaning for occupied homes, move-in properties, offices and commercial establishments in Whitefield and Bengaluru.",
    overview:
      "Beyond everyday sweeping and wiping, deep cleaning addresses built-up grime in kitchens, bathrooms, window tracks, glass surfaces, cabinetry and fixtures. We provide methodical deep cleaning for residential and commercial spaces alike.",
    image: "/images/service-deep-cleaning.webp",
    alt: "Residential and commercial deep cleaning team sanitizing a modern Indian apartment",
    icon: "home",
    seoTitle:
      "Residential Deep Cleaning in Whitefield, Bangalore | Aastik Facility Management Services",
    seoDescription:
      "Residential and commercial deep cleaning services in Whitefield and Bangalore for homes, apartments, offices and retail spaces. Request a free quotation.",
    scopePoints: [
      "Detailed floor scrubbing, tile grout cleaning and skirting wipe-downs",
      "Kitchen degreasing for counters, tiles, sinks, exhaust hoods and exterior cabinets",
      "Bathroom descaling and cleaning of tiles, fittings, mirrors and glass partitions",
      "Window frames, sliding tracks, grills, doors and switchboard surface cleaning",
      "Fan, light fixture and high-reach dusting across rooms and workstations",
      "Move-in, move-out and periodic deep cleaning for homes and offices",
    ],
    suitableFor: [
      "Independent Houses",
      "Residential Apartments",
      "Corporate Offices",
      "Retail Stores",
      "Property Owners",
    ],
    processNotes: [
      "Share your home configuration (such as 2BHK/3BHK/villa) or office square footage.",
      "Specify whether the space is furnished, unoccupied or an active workspace.",
      "Request a tailored quotation via phone or WhatsApp.",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
