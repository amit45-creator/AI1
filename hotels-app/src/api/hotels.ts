import type {
  HotelDetailResponse,
  HotelFilters,
  HotelsListResponse,
} from '@/types/hotel'

const API_BASE = 'https://demohotelsapi.pythonanywhere.com/hotels'

function buildQuery(filters: HotelFilters): string {
  const params = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value !== undefined && value !== '' && value !== null) {
      params.set(key, String(value))
    }
  })

  const query = params.toString()
  return query ? `?${query}` : ''
}

export async function fetchHotels(
  filters: HotelFilters = {},
): Promise<HotelsListResponse> {
  const response = await fetch(`${API_BASE}/${buildQuery(filters)}`)

  if (!response.ok) {
    throw new Error('Failed to fetch hotels. Please try again.')
  }

  return response.json()
}

export async function fetchHotelById(id: number): Promise<HotelDetailResponse> {
  const response = await fetch(`${API_BASE}/${id}/`)

  if (!response.ok) {
    throw new Error('Hotel not found.')
  }

  return response.json()
}

export function formatPrice(price: string | number): string {
  const amount = typeof price === 'string' ? parseFloat(price) : price
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
