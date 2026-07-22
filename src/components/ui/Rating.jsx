import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa'

// Renders a 5-star rating display from a numeric value (e.g. 4.5)
function Rating({ value = 0, reviews }) {
  const fullStars = Math.floor(value)
  const hasHalfStar = value - fullStars >= 0.5
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

  return (
    <div className="flex items-center gap-1 text-amber-400 text-sm">
      {Array.from({ length: fullStars }).map((_, i) => (
        <FaStar key={`full-${i}`} />
      ))}
      {hasHalfStar && <FaStarHalfAlt key="half" />}
      {Array.from({ length: emptyStars }).map((_, i) => (
        <FaRegStar key={`empty-${i}`} />
      ))}
      {reviews !== undefined && (
        <span className="ml-1 text-link-600 hover:underline">{reviews.toLocaleString()}</span>
      )}
    </div>
  )
}

export default Rating
