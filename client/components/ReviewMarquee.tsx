import type { Review } from "@/lib/reviews";
import MarqueeRow from "./MarqueeRow";

function ReviewCard({ review }: { review: Review }) {
  return (
    <figure className="review-card">
      <div className="review-stars" role="img" aria-label={`${review.rating} trên 5 sao`}>
        {Array.from({ length: 5 }, (_, index) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={index} src="/icons/feedback-star.webp" alt="" aria-hidden="true" width={18} height={18} data-off={index >= review.rating || undefined} />
        ))}
      </div>
      <blockquote>{review.text}</blockquote>
      <figcaption>
        <span className="review-avatar" aria-hidden="true">{review.name.slice(0, 1).toUpperCase()}</span>
        <span><b>{review.name}</b>{review.role && <small>{review.role}</small>}</span>
      </figcaption>
    </figure>
  );
}

/** Hai hàng đánh giá tự trượt ngược chiều nhau; rê chuột thì dừng, bật giảm chuyển động thì thành hàng cuộn tay (xem MarqueeRow). */
export default function ReviewMarquee({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null;
  const half = Math.ceil(reviews.length / 2);
  const rows = reviews.length > 3 ? [reviews.slice(0, half), reviews.slice(half)] : [reviews];

  return (
    <section className="review-section" aria-labelledby="review-title">
      <h2 id="review-title">Người học nói gì về LênTrình</h2>
      <div className="review-rows">
        {rows.map((row, rowIndex) => (
          <MarqueeRow key={rowIndex} seconds={rowIndex === 1 ? 72 : 60} reverse={rowIndex === 1}>
            {/* Lặp sáu lần để hàng luôn tràn màn hình và vòng trượt (-50%) liền mạch; các bản lặp ẩn khỏi trình đọc màn hình. */}
            {[0, 1, 2, 3, 4, 5].map((copy) => (
              <div className="review-group" key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map((review, index) => <ReviewCard review={review} key={`${copy}-${index}`} />)}
              </div>
            ))}
          </MarqueeRow>
        ))}
      </div>
    </section>
  );
}
