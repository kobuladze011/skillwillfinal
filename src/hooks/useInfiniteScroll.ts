import { useEffect, useRef } from 'react'

interface UseInfiniteScrollParams {
  isFetching: boolean
  hasNextPage: boolean
  onLoadMore: () => void
}

export const useInfiniteScroll = ({
  isFetching,
  hasNextPage,
  onLoadMore,
}: UseInfiniteScrollParams) => {
  const sentinelRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const target = sentinelRef.current
    if (!target) return

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry.isIntersecting || isFetching || !hasNextPage) {
          return
        }

        onLoadMore()
      },
      {
        root: null,
        rootMargin: '200px',
        threshold: 0.1,
      },
    )

    observer.observe(target)

    return () => {
      observer.disconnect()
    }
  }, [hasNextPage, isFetching, onLoadMore])

  return sentinelRef
}
