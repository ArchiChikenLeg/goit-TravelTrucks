import { useDispatch } from 'react-redux';
import {
  setLocationFilter,
  setFormFilter,
  toggleFeatureFilter,
} from '../store/campersSlice';

const featureOptions = [
  { value: 'AC', label: 'Кондиціонер' },
  { value: 'kitchen', label: 'Кухня' },
  { value: 'bathroom', label: 'Ванна' },
  { value: 'TV', label: 'TV' },
  { value: 'radio', label: 'Radio' },
  { value: 'refrigerator', label: 'Холодильник' },
  { value: 'microwave', label: 'Мікрохвильовка' },
  { value: 'gas', label: 'Газ' },
  { value: 'water', label: 'Вода' },
];

const formOptions = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'motorhome', label: 'Motorhome' },
  { value: 'campervan', label: 'Campervan' },
  { value: 'van', label: 'Van' },
];

export default function FilterPanel({ filters }) {
  const dispatch = useDispatch();

  return (
    <div className="filter-panel">
      <div className="filter-group">
        <label htmlFor="location">Локація</label>
        <input
          id="location"
          type="text"
          value={filters.location}
          onChange={(event) => dispatch(setLocationFilter(event.target.value))}
          placeholder="Наприклад, Ukraine, Kyiv"
        />
      </div>

      <div className="filter-group">
        <label>Тип кузова</label>
        {formOptions.map((option) => (
          <button
            key={option.value}
            className={`filter-chip ${filters.form === option.value ? 'active' : ''}`}
            type="button"
            onClick={() => dispatch(setFormFilter(option.value))}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="filter-group">
        <p>Зручності</p>
        <div className="feature-grid">
          {featureOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-chip ${filters.features.includes(option.value) ? 'active' : ''}`}
              onClick={() => dispatch(toggleFeatureFilter(option.value))}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
