import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Sparkles } from 'lucide-react'
import { fetchHotels } from '@/api/hotels'
import SearchFilters, {
  defaultFilters,
  filtersToApiParams,
  type FilterState,
} from '@/components/hotels/SearchFilters'
import HotelGrid from '@/components/hotels/HotelGrid'
import Pagination from '@/components/hotels/Pagination'
import LoadingSpinner from '@/components/ui/LoadingSpinner'
import ErrorMessage from '@/components/ui/ErrorMessage'

const PAGE_SIZE = 9

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(defaultFilters)
  const [page, setPage] = useState(1)

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ['hotels', appliedFilters, page],
    queryFn: () => fetchHotels(filtersToApiParams(appliedFilters, page, PAGE_SIZE)),
  })

  const handleApply = () => {
    setAppliedFilters(filters)
    setPage(1)
  }

  const handleReset = () => {
    setFilters(defaultFilters)
    setAppliedFilters(defaultFilters)
    setPage(1)
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-teal-600 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80')] bg-cover bg-center opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              499+ hotels across India
            </div>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">
              Discover Your Perfect Stay
            </h1>
            <p className="mt-4 text-lg text-teal-50/90">
              Search, filter, and explore premium hotels in Mumbai, Goa, Delhi, and more.
              Find the best deals tailored to your budget and preferences.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
        <SearchFilters
          filters={filters}
          onChange={setFilters}
          onApply={handleApply}
          onReset={handleReset}
        />

        {isLoading && <LoadingSpinner />}

        {isError && (
          <ErrorMessage
            message={error instanceof Error ? error.message : 'Failed to load hotels'}
            onRetry={() => refetch()}
          />
        )}

        {data && !isLoading && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-900">
                {data.count} hotel{data.count !== 1 ? 's' : ''} available
              </h2>
            </div>

            <HotelGrid hotels={data.data} />

            <Pagination
              currentPage={page}
              totalCount={data.count}
              pageSize={PAGE_SIZE}
              onPageChange={setPage}
            />
          </>
        )}
      </div>
    </div>
  )
}
