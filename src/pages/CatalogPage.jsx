import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCampers,
  resetFilters,
} from '../store/campersSlice';
import FilterPanel from '../components/FilterPanel';
import Loader from '../components/Loader';
import CamperCard from '../components/CamperCard';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, loading, error, page, hasMore, filters } = useSelector((state) => state.campers);

  useEffect(() => {
    dispatch(fetchCampers({ page: 1, filters }));
  }, [dispatch, filters]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchCampers({ page: page + 1, filters }));
    }
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return (
    <main className="page shell catalog-page">
      <section className="catalog-header">
        <div>
          <h1>Каталог кемперів</h1>
          <p>Фільтруйте за локацією, типом кузова та зручностями, щоб знайти ідеальний кемпер.</p>
        </div>
      </section>

      <div className="catalog-grid">
        <aside className="catalog-sidebar">
          <FilterPanel filters={filters} />
          <button className="button button-secondary reset-button" type="button" onClick={handleReset}>
            Скинути фільтри
          </button>
        </aside>
        <section className="catalog-results">
          {loading && page === 1 ? (
            <Loader />
          ) : error ? (
            <div className="message error">Помилка: {error}</div>
          ) : (
            <>
              <div className="cards-grid">
                {items.length > 0 ? (
                  items.map((camper) => <CamperCard key={camper.id} camper={camper} />)
                ) : (
                  <div className="message">Кемпери не знайдені. Спробуйте інші критерії.</div>
                )}
              </div>
              {loading && page > 1 && <Loader />}
              {hasMore && items.length > 0 && (
                <button className="button button-primary load-more" type="button" onClick={handleLoadMore}>
                  Load More
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
