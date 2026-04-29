import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Link,
  Stack,
  Typography,
} from '@mui/material'
import { useQuery } from '@tanstack/react-query'
import { fetchPhotoById } from '../api/photosApi'

interface PhotoDetailsModalProps {
  photoId: string | null
  open: boolean
  onClose: () => void
}

export const PhotoDetailsModal = ({ photoId, open, onClose }: PhotoDetailsModalProps) => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['photo-details', photoId],
    queryFn: () => fetchPhotoById(photoId ?? ''),
    enabled: open && Boolean(photoId),
    staleTime: Infinity,
    gcTime: Infinity,
  })

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="md">
      <DialogTitle>Photo Details</DialogTitle>
      <DialogContent>
        {isLoading && <CircularProgress />}

        {isError && (
          <Typography color="error">Failed to load photo details. Try again.</Typography>
        )}

        {data && (
          <Stack spacing={2}>
            <Box
              component="img"
              src={data.urls.full}
              alt={data.alt_description ?? 'Selected photo'}
              sx={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', borderRadius: 1 }}
            />
            <Typography>
              <strong>Photographer:</strong> {data.user.name}
            </Typography>
            <Typography>
              <strong>Username:</strong> @{data.user.username}
            </Typography>
            <Typography>
              <strong>Resolution:</strong> {data.width} x {data.height}
            </Typography>
            <Typography>
              <strong>Likes:</strong> {data.likes}
            </Typography>
            <Typography>
              <strong>Description:</strong> {data.description ?? data.alt_description ?? 'N/A'}
            </Typography>
            {data.user.portfolio_url && (
              <Link href={data.user.portfolio_url} target="_blank" rel="noreferrer">
                Portfolio
              </Link>
            )}
          </Stack>
        )}
      </DialogContent>
    </Dialog>
  )
}
