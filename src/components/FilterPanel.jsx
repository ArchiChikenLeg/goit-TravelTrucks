import { useDispatch } from 'react-redux';
import {
  setLocationFilter,
  setFormFilter,
  setEngineFilter,
  setTransmissionFilter,
  toggleFeatureFilter,
} from '../store/campersSlice';

const formOptions = [
  { value: 'alcove', label: 'Alcove' },
  { value: 'panel', label: 'Panel Van' },
  { value: 'integrated', label: 'Integrated' },
  { value: 'semi-integrated', label: 'Semi Integrated' },
];

const engineOptions = [
  { value: 'diesel', label: 'Diesel' },
  { value: 'petrol', label: 'Petrol' },
  { value: 'hybrid', label: 'Hybrid' },
  { value: 'electric', label: 'Electric' },
];

const transmissionOptions = [
  { value: 'automatic', label: 'Automatic' },
  { value: 'manual', label: 'Manual' },
];

const featureOptions = [
  { value: 'AC', label: 'AC' },
  { value: 'kitchen', label: 'Kitchen' },
  { value: 'bathroom', label: 'Bathroom' },
  { value: 'TV', label: 'TV' },
  { value: 'radio', label: 'Radio' },
  { value: 'refrigerator', label: 'Refrigerator' },
  { value: 'microwave', label: 'Microwave' },
  { value: 'gas', label: 'Gas' },
  { value: 'water', label: 'Water' },
];

export default function FilterPanel({ filters, onSearch, onClear }) {
  const dispatch = useDispatch();

  return (
    <div className="filter-panel">
      <div className="location-block">
        <label htmlFor="location">Location</label>
        <div className="location-input">
          <span>📍</span>
          <input
            id="location"
            type="text"
            value={filters.location}
            onChange={(event) => dispatch(setLocationFilter(event.target.value))}
            placeholder="Kyiv"
          />
        </div>
      </div>

      <div className="filter-group">
        <p>Camper form</p>
        <div className="radio-group">
          {formOptions.map((option) => (
            <label key={option.value} className="radio-label">
              <input
                type="radio"
                name="form"
                value={option.value}
                checked={filters.form === option.value}
                onChange={() => dispatch(setFormFilter(option.value))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p>Engine</p>
        <div className="radio-group">
          {engineOptions.map((option) => (
            <label key={option.value} className="radio-label">
              <input
                type="radio"
                name="engine"
                value={option.value}
                checked={filters.engine === option.value}
                onChange={() => dispatch(setEngineFilter(option.value))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p>Transmission</p>
        <div className="radio-group">
          {transmissionOptions.map((option) => (
            <label key={option.value} className="radio-label">
              <input
                type="radio"
                name="transmission"
                value={option.value}
                checked={filters.transmission === option.value}
                onChange={() => dispatch(setTransmissionFilter(option.value))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p>Extras</p>
        <div className="checkbox-grid">
          {featureOptions.map((option) => (
            <label key={option.value} className="checkbox-label">
              <input
                type="checkbox"
                value={option.value}
                checked={filters.features.includes(option.value)}
                onChange={() => dispatch(toggleFeatureFilter(option.value))}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </div>

      <button type="button" className="button button-primary search-button" onClick={onSearch}>
        Search
      </button>
      <button type="button" className="button button-outline clear-button" onClick={onClear}>
        Clear filters
      </button>
    </div>
  );
}
