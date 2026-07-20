import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="page shell home-page">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">TravelTrucks</p>
          <h1>Campers of your dreams</h1>
          <p>You can find everything you want in our catalog</p>
          <Link className="button button-primary hero-button" to="/catalog">
            View Now
          </Link>
        </div>
      </section>
    </main>
  );
}
