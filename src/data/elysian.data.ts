export const elysianContact = {
  phone: "+234 707 152 3904",
  whatsapp: "2347071523904",
  website: "https://agrolocale.com",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Land", href: "#land" },
  { label: "Cottages", href: "#cottages" },
  { label: "Amenities", href: "#amenities" },
  { label: "Location", href: "#location" },
  { label: "Contact", href: "#contact" },
];

export const coreValues = [
  "Family", "Excellence", "Quality", "Humility", "Integrity",
  "Teamwork", "Communication", "Innovation", "Accountability", "Technology",
];

export const plots = [
  {
    key: "sqm300",
    size: "300 SQM",
    description: "A perfect space to bring your vision to life.",
    image: "/maintenance.png",
  },
  {
    key: "sqm600",
    size: "600 SQM",
    description: "More room for bigger possibilities.",
    image: "/maintenance.png",
  },
  {
    key: "acre",
    size: "1 ACRE",
    description: "Generous space and flexibility for larger development plans.",
    image: "/maintenance.png",
  },
] as const;

export const greenhouseDeliverables = [
  "Shade Net", "Mulching Film", "Drip Tapes", "Layflat", "UV Twine",
  "Weed Mat", "Binding Wire", "Offtake Valve", "End Cap",
  "Tank (2,000 Litres)", "Other Plumbing Materials",
];

export const developments = [
  {
    key: "villa",
    title: "Villas",
    description: "Create your personal haven within Elysian Farms & Resort.",
    image: "/maintenance-2.png",
  },
  {
    key: "bungalow",
    title: "Bungalows",
    description: "Comfortable and convenient living in a thoughtfully planned environment.",
    image: "/maintenance-2.png",
  },
  {
    key: "apartment",
    title: "Block of Apartments",
    description: "Explore opportunities for multi-unit residential development.",
    image: "/maintenance-2.png",
  },
  {
    key: "businessDistrict",
    title: "Business District",
    description: "Develop commercial spaces within the resort environment.",
    image: "/maintenance-2.png",
  },
] as const;

export const cottageOptions = [
  { key: "oneBedroom", title: "1 Bedroom Cottage", image: "/maintenance-2.png" },
  { key: "twoBedroom", title: "2 Bedroom Cottage", image: "/maintenance-2.png" },
  { key: "threeBedroom", title: "3 Bedroom Cottage", image: "/maintenance-2.png" },
] as const;

export const cottageBenefits = [
  ["Lifestyle Decision", "Buy into a growing resort community with access to the experience centre, pool, games arena and restaurant."],
  ["Relaxation & Nature", "A getaway home amidst nature, precision agriculture and curated experiences."],
  ["Lodging Income", "An opportunity to earn from lodging fees when visitors stay at Elysian. Income is not guaranteed."],
  ["Full Management by Company", "Marketing, concierge and lodging services can be undertaken by the company."],
  ["Animal Attractions", "Peacocks, geese, horses, donkeys, monkeys and other animal attractions are featured in the brochure."],
  ["Greenhouse Farming", "Enjoy access to fresh food being grown in a controlled environment at the resort."],
] as const;

export const amenities = [
  "Gazebos", "Electricity", "Solar upon request", "Solar streetlights",
  "Green spaces", "Greenhouses", "Experience centre", "Game area", "Spa",
  "Tennis court", "Resort pool", "Animal attractions", "Resort shuttle",
  "Dining area", "Conference room", "Farmer's market", "Fresh farm produce",
];

export const landmarks = [
  "Omi-Adio Train Station",
  "Ido Market",
  "Ibadan Polytechnic",
  "Ologuneru",
  "Eleyele",
  "Challenge",
];

export function whatsappUrl(message: string) {
  return `https://wa.me/${elysianContact.whatsapp}?text=${encodeURIComponent(message)}`;
}
