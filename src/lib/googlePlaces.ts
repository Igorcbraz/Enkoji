import { CURATED_REVIEWS, DEFAULT_RATING_SUMMARY, type TempleReview } from '@/data/reviews'
import { SITE } from '@/data/site'

export interface TempleGoogleData {
  source: 'google' | 'fallback'
  rating: number
  reviewCount: number
  reviews: readonly TempleReview[]
  weekdayDescriptions?: readonly string[]
}

interface GooglePlaceReviewRaw {
  rating?: number
  relativePublishTimeDescription?: string
  text?: { text?: string }
  originalText?: { text?: string }
  authorAttribution?: { displayName?: string }
}

interface GooglePlaceResponse {
  rating?: number
  userRatingCount?: number
  reviews?: GooglePlaceReviewRaw[]
  regularOpeningHours?: {
    weekdayDescriptions?: string[]
  }
}

function getInitial(name: string): string {
  const cleaned = name.trim()
  return cleaned.length > 0 ? cleaned.charAt(0).toUpperCase() : 'V'
}

export async function getTempleGoogleData(): Promise<TempleGoogleData> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY

  if (!apiKey) {
    return {
      source: 'fallback',
      rating: DEFAULT_RATING_SUMMARY.rating,
      reviewCount: DEFAULT_RATING_SUMMARY.reviewCount,
      reviews: CURATED_REVIEWS,
    }
  }

  try {
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${SITE.googlePlaceId}?languageCode=pt-BR`,
      {
        headers: {
          'X-Goog-Api-Key': apiKey,
          'X-Goog-FieldMask': 'rating,userRatingCount,reviews,regularOpeningHours',
        },
        next: { revalidate: 86400 },
      }
    )

    if (!response.ok) {
      throw new Error(`Google Places responded with status ${response.status}`)
    }

    const data = (await response.json()) as GooglePlaceResponse

    const liveReviews: TempleReview[] = (data.reviews ?? [])
      .map((item, idx): TempleReview | null => {
        const text = (item.text?.text ?? item.originalText?.text ?? '').trim()
        const author = (item.authorAttribution?.displayName ?? '').trim()
        const rating = item.rating ?? 5

        if (!text || !author || rating < 4) return null

        return {
          id: `google-live-${idx}`,
          author,
          initial: getInitial(author),
          rating,
          text: text.length > 210 ? `${text.slice(0, 207).trimEnd()}…` : text,
          context: 'Avaliação Google Maps',
          source: 'Google',
          relativeTime: item.relativePublishTimeDescription || 'Google Maps',
          tone: idx % 2 === 0 ? 'moss' : 'earth',
        }
      })
      .filter((item): item is TempleReview => item !== null)

    const liveAuthors = new Set(liveReviews.map((r) => r.author.toLowerCase()))
    const mergedReviews = [
      ...liveReviews,
      ...CURATED_REVIEWS.filter((r) => !liveAuthors.has(r.author.toLowerCase())),
    ]

    return {
      source: 'google',
      rating: typeof data.rating === 'number' ? data.rating : DEFAULT_RATING_SUMMARY.rating,
      reviewCount:
        typeof data.userRatingCount === 'number'
          ? data.userRatingCount
          : DEFAULT_RATING_SUMMARY.reviewCount,
      reviews: mergedReviews,
      weekdayDescriptions: data.regularOpeningHours?.weekdayDescriptions,
    }
  } catch {
    return {
      source: 'fallback',
      rating: DEFAULT_RATING_SUMMARY.rating,
      reviewCount: DEFAULT_RATING_SUMMARY.reviewCount,
      reviews: CURATED_REVIEWS,
    }
  }
}
