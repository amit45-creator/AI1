import { Hotel as HotelIcon } from 'lucide-react'
import type { Hotel } from '@/types/hotel'
import HotelCard from './HotelCard'

interface HotelGridProps {
  hotels: Hotel[]
}

export default function HotelGrid({ hotels }: HotelGridProps) {
  if (hotels.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-slate-100">
          <HotelIcon className="h-7 w-7 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800">No hotels found</h3>
        <p className="mt-1 max-w-sm text-sm text-slate-500">
          Try adjusting your filters or search term to discover more stays.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {hotels.map((hotel) => (
        <HotelCard key={hotel.id} hotel={hotel} />
      ))}
    </div>
  )
}
