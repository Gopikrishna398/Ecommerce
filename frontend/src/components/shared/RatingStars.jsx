import { Star } from "lucide-react";

function RatingStars({ rating, reviews, compact = false }) {
  return (
    <div className={`flex items-center gap-2 ${compact ? "text-sm" : "text-base"}`}>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={compact ? 15 : 18}
            className={
              star <= Math.round(rating)
                ? "fill-orange-400 text-orange-400"
                : "text-slate-300 dark:text-slate-600"
            }
          />
        ))}
      </div>
      <span className="font-medium text-[var(--text-primary)]">{rating}</span>
      {typeof reviews === "number" ? (
        <span className="text-[var(--text-muted)]">({reviews} reviews)</span>
      ) : null}
    </div>
  );
}

export default RatingStars;
