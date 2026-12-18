interface PhotoProps {
  /** id фотографии из public/assets/img (photo-<id>-500.jpg, -960.jpg, и .jpg для 1280px, если есть) */
  id: string
  alt: string
  width: number
  height: number
  /** Есть ли версия 1280px (photo-<id>.jpg) */
  large?: boolean
  sizes?: string
  className?: string
  /** Откуда кадр: stand-in — живой поиск, library-057 — библиотека скилла */
  source?: string
}

const base = `${import.meta.env.BASE_URL}assets/img/`

/**
 * Фотография-заглушка из скилла (лицензия и автор — в строке кредитов в футере).
 * Без подписи под изображением; ленивая загрузка, размеры заданы, чтобы не было сдвига вёрстки.
 */
export function Photo({
  id,
  alt,
  width,
  height,
  large = false,
  sizes = '(min-width: 1024px) 60vw, 100vw',
  className,
  source = 'stand-in',
}: PhotoProps) {
  const name = `photo-${id}`
  const srcSet = [`${base}${name}-500.jpg 500w`, `${base}${name}-960.jpg 960w`, large && `${base}${name}.jpg 1280w`]
    .filter(Boolean)
    .join(', ')
  return (
    <figure className={['photo', className].filter(Boolean).join(' ')}>
      <img
        src={`${base}${name}-960.jpg`}
        srcSet={srcSet}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading="lazy"
        decoding="async"
        data-source={source}
        data-subject="food"
      />
    </figure>
  )
}
