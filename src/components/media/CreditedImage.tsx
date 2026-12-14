import { CLEARED_MEDIA_RIGHTS_STATUSES } from '@/lib/mediaRights'
import imageVariants from '@/generated/imageVariants.json'
import { normalizeHref } from '@/lib/site'

type CreditedImageProps = {
  src?: string
  alt?: string
  source?: string
  sourceUrl?: string
  originalMedia?: string
  licenseNote?: string
  className?: string
  priority?: boolean
  sizes?: string
  creditLink?: boolean
  rightsStatus?: string
  showCredit?: boolean
  fallbackSrc?: string
  fallbackAlt?: string
  fallbackSource?: string
}

export function CreditedImage({
  src,
  alt,
  source,
  sourceUrl,
  originalMedia,
  licenseNote,
  className = 'card-cover',
  priority = false,
  sizes,
  creditLink = true,
  rightsStatus,
  showCredit: showCreditOverride,
  fallbackSrc,
  fallbackAlt,
  fallbackSource = 'Pokopia Portal original editorial illustration',
}: CreditedImageProps) {
  const canUseCreditedImage = Boolean(src && source && rightsStatus && CLEARED_MEDIA_RIGHTS_STATUSES.has(rightsStatus))
  const imageSrc = canUseCreditedImage ? src : fallbackSrc
  const imageAlt = canUseCreditedImage ? (alt || source) : (fallbackAlt || alt || fallbackSource)
  const imageSource = canUseCreditedImage ? source : fallbackSource
  const showCredit = showCreditOverride ?? (canUseCreditedImage || fallbackSrc)
  if (!imageSrc) return null

  const isRemote = imageSrc.startsWith('http://') || imageSrc.startsWith('https://')
  const variants = imageVariants[imageSrc as keyof typeof imageVariants]
  const responsiveSrcSet = variants?.map((variant) => `${variant.src} ${variant.width}w`).join(', ')
  const responsiveSizes = sizes || '(max-width: 768px) 100vw, 360px'
  const loading = priority ? 'eager' : 'lazy'
  const fetchPriority = priority ? 'high' : 'auto'

  return (
    <figure style={{ margin: 0 }}>
      <div className={className}>
        <picture>
          {responsiveSrcSet && <source type="image/webp" srcSet={responsiveSrcSet} sizes={responsiveSizes} />}
          <img
            src={imageSrc}
            alt={imageAlt}
            loading={loading}
            decoding="async"
            fetchPriority={fetchPriority}
            referrerPolicy={isRemote ? 'no-referrer' : undefined}
            sizes={responsiveSrcSet ? responsiveSizes : sizes}
          />
        </picture>
      </div>
      <figcaption style={{ color: '#777', fontSize: '0.75rem', lineHeight: 1.5, marginTop: '0.35rem' }}>
        {showCredit && (
          <span>
            Image source: {canUseCreditedImage && sourceUrl && creditLink ? <a href={normalizeHref(sourceUrl)} rel="nofollow noopener noreferrer" target="_blank">{imageSource}</a> : imageSource}
          </span>
        )}
        {canUseCreditedImage && originalMedia && (
          <>
            <br />
            <span>Original media: {originalMedia}</span>
          </>
        )}
        {canUseCreditedImage && priority && licenseNote && (
          <>
            <br />
            <span>Use note: {licenseNote}</span>
          </>
        )}
      </figcaption>
    </figure>
  )
}
