import { Search, SlidersHorizontal, X } from 'lucide-react'
import { LOCATIONS, SORT_OPTIONS, type HotelFilters } from '@/types/hotel'

export interface FilterState {
  search: string
  location: string
  min_price: string
  max_price: string
  min_rating: string
  max_rating: string
  order_by: string
}

interface SearchFiltersProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  onApply: () => void
  onReset: () => void
}

export const defaultFilters: FilterState = {
  search: '',
  location: '',
  min_price: '',
  max_price: '',
  min_rating: '',
  max_rating: '',
  order_by: '-rating',
}

export function filtersToApiParams(
  filters: FilterState,
  page: number,
  pageSize: number,
): HotelFilters {
  const params: HotelFilters = {
    limit: pageSize,
    skip: (page - 1) * pageSize,
    order_by: filters.order_by || '-rating',
  }

  if (filters.search.trim()) params.search = filters.search.trim()
  if (filters.location) params.location = filters.location
  if (filters.min_price) params.min_price = Number(filters.min_price)
  if (filters.max_price) params.max_price = Number(filters.max_price)
  if (filters.min_rating) params.min_rating = Number(filters.min_rating)
  if (filters.max_rating) params.max_rating = Number(filters.max_rating)

  return params
}

export default function SearchFilters({
  filters,
  onChange,
  onApply,
  onReset,
}: SearchFiltersProps) {
  const update = (key: keyof FilterState, value: string) => {
    onChange({ ...filters, [key]: value })
  }

  const hasActiveFilters =
    filters.search ||
    filters.location ||
    filters.min_price ||
    filters.max_price ||
    filters.min_rating ||
    filters.max_rating ||
    filters.order_by !== '-rating'

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-5 w-5 text-brand-700" />
          <h2 className="text-lg font-semibold text-slate-900">Search & Filters</h2>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="flex items-center gap-1 text-sm font-medium text-slate-500 transition hover:text-rose-600"
          >
            <X className="h-4 w-4" />
            Clear all
          </button>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          onApply()
        }}
        className="space-y-4"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by hotel name or location..."
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Location
            </label>
            <select
              value={filters.location}
              onChange={(e) => update('location', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              <option value="">All cities</option>
              {LOCATIONS.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Min Price (₹)
            </label>
            <input
              type="number"
              min="0"
              placeholder="1000"
              value={filters.min_price}
              onChange={(e) => update('min_price', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Max Price (₹)
            </label>
            <input
              type="number"
              min="0"
              placeholder="10000"
              value={filters.max_price}
              onChange={(e) => update('max_price', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Sort by
            </label>
            <select
              value={filters.order_by}
              onChange={(e) => update('order_by', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Min Rating
            </label>
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              placeholder="2.5"
              value={filters.min_rating}
              onChange={(e) => update('min_rating', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-500">
              Max Rating
            </label>
            <input
              type="number"
              min="0"
              max="5"
              step="0.1"
              placeholder="5.0"
              value={filters.max_rating}
              onChange={(e) => update('max_rating', e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-brand-500 focus:bg-white focus:ring-2 focus:ring-brand-100"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          {LOCATIONS.slice(0, 6).map((city) => (
            <button
              key={city}
              type="button"
              onClick={() => {
                onChange({ ...filters, location: city })
              }}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                filters.location === city
                  ? 'border-brand-600 bg-brand-50 text-brand-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-700'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-brand-700 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800 sm:w-auto sm:px-8"
        >
          Search Hotels
        </button>
      </form>
    </div>
  )
}
