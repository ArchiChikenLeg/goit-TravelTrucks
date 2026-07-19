import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main className="page shell home-page">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">TravelTrucks</span>
          <h1>Оренда кемперів для мандрівок Україною та Європою</h1>
          <p>
            Знайди ідеальний кемпер для наступної подорожі, забронюй онлайн та вирушай у дорогу з комфортом.
          </p>
          <Link className="button button-primary" to="/catalog">
            View Now
          </Link>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <h2>Комфорт та свобода</h2>
            <p>Переглянь каталог кемперів та обирай свій ідеальний транспорт.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
