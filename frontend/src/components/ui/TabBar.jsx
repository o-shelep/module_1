export default function TabBar({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map((label, i) => (
        <button
          key={label}
          className={`tab ${active === i ? 'active' : ''}`}
          onClick={() => onChange(i)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
