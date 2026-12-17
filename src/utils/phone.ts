// Ugandan mobile numbers, stored in international format: +256XXXXXXXXX.

export function normalizeUgandaPhone(input: string): string | null {
  let digits = input.replace(/\D/g, '');
  if (digits.startsWith('256')) digits = digits.slice(3);
  if (digits.startsWith('0')) digits = digits.slice(1);
  if (!/^7\d{8}$/.test(digits)) return null;
  return `+256${digits}`;
}

export function formatUgandaPhone(phone: string): string {
  const n = normalizeUgandaPhone(phone);
  if (!n) return phone;
  const d = n.slice(4);
  return `+256 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
}