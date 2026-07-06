import { Link, useParams } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, MapPin, Star } from 'lucide-react'
import { fetchHotelById, formatPrice } from '@/api/hotels'
import PhotoGallery from '@/components/hotels/PhotoGallery'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'
import { getRatingColor } from '@/lib/utils'

export default function HotelDetailPage() {
  const { id } = useParams<{ id: string }>()
  const hotelId = Number(id)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['hotel', hotelId],
    queryFn: () => fetchHotelById(hotelId),
    enabled: !Number.isNaN(hotelId) && hotelId > 0,
  })

  const hotel = data?.data

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-brand-700"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to all hotels
      </Link>

      {isLoading && <LoadingSpinner message="Loading hotel details..." />}

      {isError && (
        <ErrorMessage
          message={error instanceof Error ? error.message : 'Failed to load hotel'}
          onRetry={() => refetch()}
        />
      )}

      {hotel && (
        <div className="space-y-8">
          <PhotoGallery photos={hotel.photos} name={hotel.name} />

          <div className="grid gap-8 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                    {hotel.name}
                  </h1>
                  <div className="mt-2 flex items-center gap-1.5 text-slate-500">
                    <MapPin className="h-4 w-4" />
                    <span className="text-base">{hotel.location}</span>
                  </div>
                </div>

                <div
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold ${getRatingColor(hotel.rating)}`}
                >
                  <Star className="h-4 w-4 fill-current" />
                  {hotel.rating.toFixed(1)} / 5.0
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
                <h2 className="text-lg font-semibold text-slate-900">About this hotel</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{hotel.description}</p>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-500">Price per night</p>
                <p className="mt-1 text-3xl font-bold text-brand-700">
                  {formatPrice(hotel.price)}
                </p>

                <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Location</span>
                    <span className="font-medium text-slate-800">{hotel.location}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Rating</span>
                    <span className="font-medium text-slate-800">
                      {hotel.rating.toFixed(1)} ★
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Photos</span>
                    <span className="font-medium text-slate-800">
                      {hotel.photos.length} images
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="mt-6 w-full rounded-xl bg-brand-700 py-3 text-sm font-semibold text-white transition hover:bg-brand-800"
                >
                  Book Now
                </button>
                <p className="mt-2 text-center text-xs text-slate-400">
                  Demo booking — no actual reservation
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
