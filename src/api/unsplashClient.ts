import axios from 'axios'

const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY

if (!accessKey) {
  // eslint-disable-next-line no-console
  console.warn('VITE_UNSPLASH_ACCESS_KEY is missing. Unsplash requests will fail.')
}

export const unsplashClient = axios.create({
  baseURL: 'https://api.unsplash.com',
  headers: {
    Authorization: `Client-ID ${accessKey}`,
  },
})
