import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchCampers,
  resetFilters,
} from '../store/campersSlice';
import FilterPanel from '../components/FilterPanel';
import Loader from '../components/Loader';
import CamperCard from '../components/CamperCard';
import EmptyState from '../components/EmptyState';

export default function CatalogPage() {
  const dispatch = useDispatch();
  const { items, loading, error, page, hasMore, filters } = useSelector((state) => state.campers);

  useEffect(() => {
    dispatch(fetchCampers({ page: 1, filters }));
  }, [dispatch]);

  const handleLoadMore = () => {
    if (!loading && hasMore) {
      dispatch(fetchCampers({ page: page + 1, filters }));
    }
  };

  const handleReset = () => {
    dispatch(resetFilters());
    dispatch(fetchCampers({ page: 1, filters: { location: '', form: '', engine: '', transmission: '', features: [] } }));
  };

  const handleSearch = () => {
    dispatch(fetchCampers({ page: 1, filters }));
  };

  return (
    <main className="page shell catalog-page">
      <div className="catalog-grid">
        <aside className="catalog-sidebar">
          <FilterPanel filters={filters} onSearch={handleSearch} onClear={handleReset} />
        </aside>
        <section className="catalog-results">
          {loading && page === 1 ? (
            <Loader overlay={true} />
          ) : error ? (
            <div className="message error">Помилка: {error}</div>
          ) : items.length === 0 ? (
            <EmptyState
              title="No campers found"
              description="We couldn't find any campers that match your filters. Try adjusting your search or clearing some filters."
              onClear={handleReset}
              onViewAll={handleSearch}
            />
          ) : (
            <>
              <div className="cards-list">
                {items.map((camper) => (
                  <CamperCard key={camper.id} camper={camper} />
                ))}
              </div>
              {loading && page > 1 && <Loader />}
              {hasMore && items.length > 0 && (
                <button className="button button-secondary load-more" type="button" onClick={handleLoadMore}>
                  Load more
                </button>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
