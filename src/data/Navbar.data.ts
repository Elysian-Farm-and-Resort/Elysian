export type NavItem = {
  label: string;
  href: string;
};

export const navItems: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Land", href: "/land" },
  { label: "Cottages", href: "/cottages" },
  { label: "Amenities", href: "/amenities" },
  { label: "Location", href: "/location" },
  { label: "Contact", href: "/contact" },
]



export const navCta: NavItem = {
  label: "Chat on WhatsApp",
  href: "https://wa.me/8070426133?text=Hi%20Elysian%20Team,%20I%20would%20like%20to%20know%20more%20about%20your%20offerings.",
};