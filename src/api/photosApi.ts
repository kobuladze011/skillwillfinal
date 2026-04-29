import { unsplashClient } from './unsplashClient'
import type { UnsplashPhoto, UnsplashSearchResponse } from '../types/unsplash'

const PER_PAGE = 20

export interface PhotosPage {
  photos: UnsplashPhoto[]
  nextPage: number | null
}

export const fetchPhotos = async (page: number): Promise<PhotosPage> => {
  const { data } = await unsplashClient.get<UnsplashPhoto[]>('/photos', {
    params: {
      page,
      per_page: PER_PAGE,
    },
  })

  return {
    photos: data,
    nextPage: data.length < PER_PAGE ? null : page + 1,
  }
}

export const searchPhotos = async (query: string, page: number): Promise<PhotosPage> => {
  const { data } = await unsplashClient.get<UnsplashSearchResponse>('/search/photos', {
    params: {
      query,
      page,
      per_page: PER_PAGE,
    },
  })

  return {
    photos: data.results,
    nextPage: page >= data.total_pages ? null : page + 1,
  }
}

export const fetchPhotoById = async (id: string): Promise<UnsplashPhoto> => {
  const { data } = await unsplashClient.get<UnsplashPhoto>(`/photos/${id}`)
  return data
}
