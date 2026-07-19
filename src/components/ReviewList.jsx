export default function ReviewList({ reviews }) {
  return (
    <section className="review-list">
      <h2>Відгуки</h2>
      {reviews?.length > 0 ? (
        <ul>
          {reviews.map((review, index) => (
            <li key={`${review.reviewer_name}-${index}`} className="review-item">
              <div className="reviewer">
                <strong>{review.reviewer_name}</strong>
                <span>{'★'.repeat(review.reviewer_rating)}{'☆'.repeat(5 - review.reviewer_rating)}</span>
              </div>
              <p>{review.comment}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>Відгуків ще немає.</p>
      )}
    </section>
  );
}
