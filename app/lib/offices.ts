export interface Office {
  value: string;
  label: string;
}

// Demo data — a real backend would serve this per jurisdiction.
export const OFFICES: Office[] = [
  { value: "passport", label: "Passport Office" },
  { value: "revenue", label: "Revenue Department" },
  { value: "transport", label: "Transport Authority" },
];

export function officeLabel(value: string): string {
  return OFFICES.find((o) => o.value === value)?.label ?? value;
}
