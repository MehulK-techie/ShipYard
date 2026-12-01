const SAMPLE_REVIEWS = [
  {
    id: "rev-1",
    author: "Aarav M.",
    rating: 5,
    title: "Built to last",
    body: "Used this daily for three weeks—zero lag, great finish, and reliable battery life.",
  },
  {
    id: "rev-2",
    author: "Neha R.",
    rating: 5,
    title: "Worth every rupee",
    body: "Clean design and fits right into my daily workflow without extra clutter.",
  },
  {
    id: "rev-3",
    author: "Kabir S.",
    rating: 4,
    title: "Solid upgrade",
    body: "Noticeably lighter and faster than my previous gear. Would recommend.",
  },
];

export default function Reviews({ productName }: { productName: string }) {
  return (
    <section className="reviews">
      <div className="reviews-head">
        <h2>Customer Reviews</h2>
        <span className="reviews-summary">4.8 ★ (124 verified ratings for {productName})</span>
      </div>

      <div className="reviews-list">
        {SAMPLE_REVIEWS.map((review) => (
          <article key={review.id} className="review-item">
            <div className="review-top">
              <strong>{review.title}</strong>
              <span className="review-stars">{"★".repeat(review.rating)}</span>
            </div>
            <p className="review-body">{review.body}</p>
            <span className="review-author">— {review.author}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
