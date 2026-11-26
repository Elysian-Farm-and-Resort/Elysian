export const elysianPricing = {
  plots: {
    sqm300: null as number | null,
    sqm600: null as number | null,
    acre: null as number | null,
  },
  developments: {
    villa: null as number | null,
    bungalow: null as number | null,
    apartment: null as number | null,
    businessDistrict: null as number | null,
  },
  cottages: {
    oneBedroom: null as number | null,
    twoBedroom: null as number | null,
    threeBedroom: null as number | null,
  },
  greenhouse: {
    annualLease: 1_000_000,
  },
} as const;

export function formatNaira(value: number | null) {
  if (value === null) return "Price on enquiry";
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(value);
}
