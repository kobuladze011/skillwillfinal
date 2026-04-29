import { useMemo, useState } from 'react'
import { useInfiniteQuery } from '@tanstack/react-query'
import { Alert, Box, CircularProgress, Container, Stack, Typography } from '@mui/material'
import { fetchPhotos, searchPhotos } from './api/photosApi'
import { SearchBar } from './components/SearchBar'
import { PhotoGrid } from './components/PhotoGrid'
import { PhotoDetailsModal } from './components/PhotoDetailsModal'
import { useDebouncedValue } from './hooks/useDebouncedValue'
import { useInfiniteScroll } from './hooks/useInfiniteScroll'

function App() {
  const [searchValue, setSearchValue] = useState('')
  const [selectedPhotoId, setSelectedPhotoId] = useState<string | null>(null)
  const debouncedSearchValue = useDebouncedValue(searchValue, 500)

  const query = useInfiniteQuery({
    queryKey: ['photos', debouncedSearchValue],
    queryFn: ({ pageParam }) =>
      debouncedSearchValue.trim()
        ? searchPhotos(debouncedSearchValue.trim(), pageParam)
        : fetchPhotos(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => lastPage.nextPage,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
  })

  const photos = useMemo(
    () => query.data?.pages.flatMap((page) => page.photos) ?? [],
    [query.data?.pages],
  )

  const sentinelRef = useInfiniteScroll({
    isFetching: query.isFetchingNextPage,
    hasNextPage: Boolean(query.hasNextPage),
    onLoadMore: () => {
      if (query.hasNextPage) {
        void query.fetchNextPage()
      }
    },
  })

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h4" sx={{ fontWeight: 700 }}>
          Unsplash Gallery
        </Typography>

        <SearchBar value={searchValue} onChange={setSearchValue} />

        {!import.meta.env.VITE_UNSPLASH_ACCESS_KEY && (
          <Alert severity="warning">
            Add <strong>VITE_UNSPLASH_ACCESS_KEY</strong> in <strong>.env</strong>.
          </Alert>
        )}

        {query.isLoading && <CircularProgress />}

        {query.isError && (
          <Alert severity="error">Failed to load photos. Check API key and network.</Alert>
        )}

        {!query.isLoading && !query.isError && (
          <PhotoGrid photos={photos} onPhotoClick={setSelectedPhotoId} />
        )}

        <Box ref={sentinelRef} sx={{ height: 1 }} />

        {query.isFetchingNextPage && (
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <CircularProgress />
          </Box>
        )}
      </Stack>

      <PhotoDetailsModal
        photoId={selectedPhotoId}
        open={Boolean(selectedPhotoId)}
        onClose={() => setSelectedPhotoId(null)}
      />
    </Container>
  )
}

export default App
