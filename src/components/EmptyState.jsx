export default function EmptyState({ title, description, onClear, onViewAll }) {
  return (
    <section className="empty-state">
      <div className="empty-state-card">
        <div className="empty-state-icon">🔍</div>
        <h2>{title}</h2>
        <p>{description}</p>
        <div className="empty-state-actions">
          <button type="button" className="button button-outline" onClick={onClear}>
            Clear filters
          </button>
          <button type="button" className="button button-primary" onClick={onViewAll}>
            View all campers
          </button>
        </div>
      </div>
    </section>
  );
}
