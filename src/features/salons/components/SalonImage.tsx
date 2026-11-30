import { useState } from 'react'
import placeholder from '../../../assets/icons/ic_image_placeholder.svg'
import './SalonImage.css'

type SalonImageProps = { src?: string | null; alt?: string; className?: string }

export function SalonImage({ src, alt = '', className = '' }: SalonImageProps) {
  const [failedUrl, setFailedUrl] = useState<string>()
  const available = src && src !== failedUrl

  return (
    <span className={`salon-image ${className}`}>
      {available ? (
        <img className="salon-image__photo" src={src} alt={alt} onError={() => setFailedUrl(src)} />
      ) : (
        <img src={placeholder} alt={alt ? '기본 이미지' : ''} width={30} height={30} />
      )}
    </span>
  )
}
