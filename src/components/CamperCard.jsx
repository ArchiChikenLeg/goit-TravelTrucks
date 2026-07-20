import { Link } from 'react-router-dom';

export default function CamperCard({ camper }) {
  const { id, name, price, location, rating, description, gallery, transmission, engine, form } = camper;
  const formattedPrice = price?.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <article className="camper-card">
      <div className="card-media">
        <img src={gallery?.[0]?.thumb} alt={name} loading="lazy" />
      </div>
      <div className="card-body">
        <div className="card-header">
          <div>
            <h2>{name}</h2>
            <div className="card-meta">
              <span className="badge">★ {rating?.toFixed(1)} Reviews</span>
              <span className="badge">{location}</span>
            </div>
          </div>
          <div className="card-price">€{formattedPrice}</div>
        </div>
        <p className="card-description">{description}</p>
        <div className="card-tags">
          {engine && <span>{engine}</span>}
          {transmission && <span>{transmission}</span>}
          {form && <span>{form}</span>}
        </div>
        <Link className="button button-secondary card-button" to={`/catalog/${id}`} target="_blank" rel="noreferrer">
          Show more
        </Link>
      </div>
    </article>
  );
}
