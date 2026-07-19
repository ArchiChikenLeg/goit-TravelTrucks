import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { fetchCamperById, clearSelectedCamper } from '../store/campersSlice';
import Loader from '../components/Loader';
import Gallery from '../components/Gallery';
import ReviewList from '../components/ReviewList';
import BookingForm from '../components/BookingForm';
import FeatureList from '../components/FeatureList';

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

  const features = [
    { label: 'Transmission', value: transmission },
    { label: 'Engine', value: engine },
    { label: 'AC', value: AC },
    { label: 'Bathroom', value: bathroom },
    { label: 'Kitchen', value: kitchen },
    { label: 'TV', value: TV },
    { label: 'Radio', value: radio },
    { label: 'Refrigerator', value: refrigerator },
    { label: 'Microwave', value: microwave },
    { label: 'Gas', value: gas },
    { label: 'Water', value: water },
  ];

  return (
    <main className="page shell camper-page">
      <section className="camper-header">
        <div>
          <p className="eyebrow">{location}</p>
          <h1>{name}</h1>
          <div className="rating">Рейтинг: {rating?.toFixed(1)} / 5</div>
          <p className="camper-description">{description}</p>
        </div>
        <div className="camper-price">
          <span>Ціна за день</span>
          <strong>{price?.toLocaleString('uk-UA', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ₴</strong>
        </div>
      </section>

      <Gallery images={gallery} />

      <div className="camper-info-grid">
        <FeatureList title="Характеристики" items={features} />
        <div className="details-card">
          <h2>Технічні деталі</h2>
          <ul className="spec-list">
            {specs.map((item) => (
              item.value && (
                <li key={item.label}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              )
            ))}
          </ul>
        </div>
      </div>

      <div className="camper-bottom-grid">
        <ReviewList reviews={reviews} />
        <BookingForm camperName={name} />
      </div>
    </main>
  );
}
