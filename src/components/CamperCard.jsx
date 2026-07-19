import { Link } from 'react-router-dom';

export default function CamperCard({ camper }) {
  const { id, name, price, location, rating, description, gallery } = camper;
  const formattedPrice = price?.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <article className="camper-card">
      <img src={gallery?.[0]?.thumb} alt={name} loading="lazy" />
      <div className="camper-card-content">
        <div className="content-top">
          <h2>{name}</h2>
          <span className="camper-price">{formattedPrice} ₴</span>
        </div>
        <p className="camper-location">{location}</p>
        <p className="camper-rating">Rating: {rating?.toFixed(1)}</p>
        <p className="camper-description">{description}</p>
        <div className="card-actions">
          <Link className="button button-outline" to={`/catalog/${id}`} target="_blank" rel="noreferrer">
            Show more
          </Link>
        </div>
      </div>
    </article>
  );
}
