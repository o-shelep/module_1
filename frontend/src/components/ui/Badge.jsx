const COLOR_MAP = {
  'Електроніка': 'badge-blue',
  'Книги':       'badge-green',
  'Спорт':       'badge-orange',
};

export default function Badge({ text, colorClass }) {
  const cls = colorClass || COLOR_MAP[text] || 'badge-blue';
  return <span className={`badge ${cls}`}>{text || '—'}</span>;
}
