export default function FeatureList({ title, items }) {
  return (
    <section className="feature-list">
      <h2>{title}</h2>
      <div className="feature-grid">
        {items.filter((item) => item.value !== undefined && item.value !== null).map((item) => (
          <div key={item.label} className="feature-item">
            <span>{item.label}</span>
            <strong>{typeof item.value === 'boolean' ? (item.value ? 'Yes' : 'No') : item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
