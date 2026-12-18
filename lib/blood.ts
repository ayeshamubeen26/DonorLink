export const BLOOD_GROUPS = [
  { value: 'A_POS', label: 'A+' },
  { value: 'A_NEG', label: 'A-' },
  { value: 'B_POS', label: 'B+' },
  { value: 'B_NEG', label: 'B-' },
  { value: 'AB_POS', label: 'AB+' },
  { value: 'AB_NEG', label: 'AB-' },
  { value: 'O_POS', label: 'O+' },
  { value: 'O_NEG', label: 'O-' },
] as const;

export const labelFor = (value: string) =>
  BLOOD_GROUPS.find((g) => g.value === value)?.label ?? value;

// Donors who gave blood recently are hidden from search.
// Adjust this number to match your local medical guidelines.
export const WAIT_DAYS = 90;

export function eligibleCutoff() {
  const d = new Date();
  d.setDate(d.getDate() - WAIT_DAYS);
  return d;
}