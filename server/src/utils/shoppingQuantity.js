// Sum compatible units; retain separate terms for incompatible or free-text amounts.
export function sumQuantities(values) {
  const totals = new Map();
  for (const value of values) {
    for (const term of String(value).split(/\s+\+\s+/)) {
      const match = term.trim().match(/^(\d+(?:[.,]\d+)?)(?:\s*)(.*)$/);
      if (!match) {
        const key = `text:${term.trim()}`;
        totals.set(key, { text: term.trim(), count: (totals.get(key)?.count || 0) + 1 });
        continue;
      }
      const unit = match[2].trim();
      const key = unit.normalize('NFC').toLocaleLowerCase('vi');
      const previous = totals.get(key);
      totals.set(key, { unit: previous?.unit ?? unit, amount: (previous?.amount || 0) + Number(match[1].replace(',', '.')) });
    }
  }
  return [...totals.values()].map((item) => item.text !== undefined
    ? (item.count > 1 ? `${item.text} (${item.count} lần)` : item.text)
    : `${Number(item.amount.toFixed(6))}${item.unit ? ` ${item.unit}` : ''}`).join(' + ');
}
