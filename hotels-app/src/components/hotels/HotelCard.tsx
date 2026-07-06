import { Link } from 'react-router'
import { MapPin, Star } from 'lucide-react'
import { formatPrice } from '@/api/hotels'
import { cn, getRatingColor } from '@/lib/utils'
import type { Hotel } from '@/types/hotel'

interface HotelCardProps {
  hotel: Hotel
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <Link
      to={`/hotels/${hotel.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div
          className={cn(
            'absolute right-3 top-3 flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm',
            getRatingColor(hotel.rating),
          )}
        >
          <Star className="h-3.5 w-3.5 fill-current" />
          {hotel.rating.toFixed(1)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-1 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
          {hotel.name}
        </h3>

        <div className="mt-1.5 flex items-center gap-1 text-sm text-slate-500">
          <MapPin className="h-4 w-4 shrink-0" />
          <span className="line-clamp-1">{hotel.location}</span>
        </div>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
          {hotel.description}
        </p>

        <div className="mt-4 flex items-end justify-between border-t border-slate-100 pt-3">
          <div>
            <p className="text-xs text-slate-400">Per night</p>
            <p className="text-lg font-bold text-brand-700">
              {formatPrice(hotel.price)}
            </p>
          </div>
          <span className="rounded-lg bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
            View Details
          </span>
        </div>
      </div>
    </Link>
  )
}
