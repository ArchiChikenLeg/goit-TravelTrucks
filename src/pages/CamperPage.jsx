import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchCamperById, clearSelectedCamper } from '../store/campersSlice';
import Loader from '../components/Loader';
import Gallery from '../components/Gallery';
import ReviewList from '../components/ReviewList';
import BookingForm from '../components/BookingForm';

export default function CamperPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { selectedCamper, selectedLoading, selectedError } = useSelector((state) => state.campers);

  useEffect(() => {
    if (id) {
      dispatch(fetchCamperById(id));
    }
    return () => {
      dispatch(clearSelectedCamper());
    };
  }, [dispatch, id]);

  if (selectedLoading || !selectedCamper) {
    return (
      <main className="page shell camper-page">
        <Loader />
      </main>
    );
  }

  if (selectedError) {
    return (
      <main className="page shell camper-page">
        <div className="message error">Помилка: {selectedError}</div>
      </main>
    );
  }

  const {
    name,
    price,
    rating,
    location,
    description,
    gallery,
    reviews,
    transmission,
    engine,
    AC,
    bathroom,
    kitchen,
    TV,
    radio,
    refrigerator,
    microwave,
    gas,
    water,
    form,
    length,
    width,
    height,
    tank,
    consumption,
  } = selectedCamper;

  const specs = [
    { label: 'Form', value: form },
    { label: 'Length', value: length },
    { label: 'Width', value: width },
    { label: 'Height', value: height },
    { label: 'Tank', value: tank },
    { label: 'Consumption', value: consumption },
  ];

  const featureTags = [
    transmission,
    AC && 'AC',
    engine,
    kitchen && 'Kitchen',
    radio && 'Radio',
    TV && 'TV',
    refrigerator && 'Refrigerator',
    microwave && 'Microwave',
    gas && 'Gas',
    water && 'Water',
    form,
  ].filter(Boolean);

  return (
    <main className="page shell camper-page">
      <section className="camper-top-card">
        <div className="camper-gallery-card">
          <Gallery images={gallery} />
        </div>
        <div className="camper-details-panel">
          <p className="eyebrow">{location}</p>
          <h1>{name}</h1>
          <div className="camper-price">€{price?.toLocaleString('de-DE', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
          <div className="card-meta-row">
            <span className="badge">★ {rating?.toFixed(1)} Reviews</span>
          </div>
          <p className="camper-description">{description}</p>

          <div className="feature-tags">
            {featureTags.map((tag) => (
              <span key={tag} className="feature-tag">
                {tag}
              </span>
            ))}
          </div>

          <div className="details-table">
            {specs.map((item) => item.value && (
              <div key={item.label} className="details-row">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="camper-bottom-grid">
        <ReviewList reviews={reviews} />
        <BookingForm camperName={name} />
      </section>
    </main>
  );
}
