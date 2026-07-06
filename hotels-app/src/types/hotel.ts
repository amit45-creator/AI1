export interface Hotel {
  id: number
  name: string
  price: string
  thumbnail: string
  rating: number
  location: string
  description: string
  photos: string[]
}

export interface HotelsListResponse {
  status: number
  count: number
  returned: number
  message: string
  data: Hotel[]
}

export interface HotelDetailResponse {
  status: number
  message: string
  data: Hotel
}

export interface HotelFilters {
  search?: string
  location?: string
  min_price?: number
  max_price?: number
  min_rating?: number
  max_rating?: number
  order_by?: string
  limit?: number
  skip?: number
}

export const LOCATIONS = [
  'Ahmedabad',
  'Bengaluru',
  'Chennai',
  'Delhi',
  'Goa',
  'Gurgaon',
  'Hyderabad',
  'Jaipur',
  'Kolkata',
  'Mumbai',
  'Noida',
  'Pune',
] as const

export const SORT_OPTIONS = [
  { value: '-rating', label: 'Rating: High to Low' },
  { value: 'rating', label: 'Rating: Low to High' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
] as const
