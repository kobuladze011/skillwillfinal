import { Card, CardActionArea, CardMedia, Grid, Typography } from '@mui/material'
import type { UnsplashPhoto } from '../types/unsplash'

interface PhotoGridProps {
  photos: UnsplashPhoto[]
  onPhotoClick: (photoId: string) => void
}

export const PhotoGrid = ({ photos, onPhotoClick }: PhotoGridProps) => {
  if (!photos.length) {
    return <Typography>No photos found.</Typography>
  }

  return (
    <Grid container spacing={2}>
      {photos.map((photo) => (
        <Grid key={photo.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
          <Card>
            <CardActionArea onClick={() => onPhotoClick(photo.id)}>
              <CardMedia
                component="img"
                image={photo.urls.small}
                alt={photo.alt_description ?? 'Unsplash photo'}
                sx={{ aspectRatio: '4 / 3', objectFit: 'cover' }}
              />
            </CardActionArea>
          </Card>
        </Grid>
      ))}
    </Grid>
  )
}
