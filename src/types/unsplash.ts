export interface UnsplashPhotoUrls {
  raw: string
  full: string
  regular: string
  small: string
  thumb: string
}

export interface UnsplashUser {
  name: string
  username: string
  portfolio_url: string | null
}

export interface UnsplashPhoto {
  id: string
  description: string | null
  alt_description: string | null
  created_at: string
  width: number
  height: number
  likes: number
  color: string | null
  urls: UnsplashPhotoUrls
  user: UnsplashUser
}

export interface UnsplashSearchResponse {
  total: number
  total_pages: number
  results: UnsplashPhoto[]
}
