// Free stock photos from pexels.com, named after the service or article they belong to.
const files = import.meta.glob<string>('../assets/photos/*.jpg', {
  eager: true,
  import: 'default',
})

const FALLBACK = 'treatment-room'

const find = (name: string) => files[`../assets/photos/${name}.jpg`]

export const getPhoto = (name: string) => find(name) ?? find(FALLBACK) ?? ''
