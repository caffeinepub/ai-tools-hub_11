interface StarRatingProps {
  rating: number;
  max?: number;
}

export function StarRating({ rating, max = 5 }: StarRatingProps) {
  const stars = Array.from({ length: max }, (_, i) => i);
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`Rating: ${rating} out of ${max}`}
    >
      {stars.map((i) => {
        const filled = i + 1 <= Math.floor(rating);
        const partial = !filled && i < rating;
        const gradientId = `star-partial-${i}`;
        return (
          <svg
            key={`star-${i}`}
            className="w-3.5 h-3.5"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
          >
            <title>
              {filled ? "Filled star" : partial ? "Partial star" : "Empty star"}
            </title>
            {partial ? (
              <>
                <defs>
                  <linearGradient id={gradientId}>
                    <stop
                      offset={`${(rating - Math.floor(rating)) * 100}%`}
                      stopColor="oklch(0.83 0.17 85)"
                    />
                    <stop
                      offset={`${(rating - Math.floor(rating)) * 100}%`}
                      stopColor="oklch(0.88 0.01 265)"
                    />
                  </linearGradient>
                </defs>
                <path
                  d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                  fill={`url(#${gradientId})`}
                />
              </>
            ) : (
              <path
                d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
                fill={filled ? "oklch(0.83 0.17 85)" : "oklch(0.88 0.01 265)"}
              />
            )}
          </svg>
        );
      })}
      <span className="ml-1 text-xs font-semibold text-muted-foreground">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}
