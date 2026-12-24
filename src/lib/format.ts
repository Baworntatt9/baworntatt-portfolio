const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2026-11" -> "Nov 2026" */
export function formatMonth(value: string): string {
  const [y, m] = value.split('-');
  if (!m) return y;
  return `${MONTHS[Number(m) - 1]} ${y}`;
}

/** เรียงใหม่ไปเก่า */
export function byDateDesc<T extends { data: { date: string } }>(a: T, b: T) {
  return b.data.date.localeCompare(a.data.date);
}

/** ผลที่ได้รางวัล จะแสดงเป็นป้ายสีน้ำเงินพร้อมถ้วย */
export function isWin(result?: string): boolean {
  return !!result && /(1st|2nd|3rd|winner|champion|finalist|award|place|รางวัล|ชนะ)/i.test(result);
}

export function initials(s: string): string {
  return s
    .split(/\s+/)
    .filter((w) => /^[\p{L}\p{N}]/u.test(w))
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
