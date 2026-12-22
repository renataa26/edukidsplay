import { useState, type ReactNode } from 'react'

interface PhotoProps {
  category: string
  id: string
  alt: string
  className?: string
  /** SVG fallback if the photo is missing or fails to load */
  fallback: ReactNode
}

/**
 * Real photo for a learning card (public/images/<category>/<id>.jpg).
 * Falls back to public/images/<category>/<id>.svg placeholder, then to the SVG art.
 */
export function Photo({ category, id, alt, className, fallback }: PhotoProps) {
  const [failed, setFailed] = useState(false)
  if (failed) return <>{fallback}</>
  return (
    <img
      src={`images/${category}/${id}.jpg`}
      alt={alt}
      draggable={false}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '20px' }}
    />
  )
}
