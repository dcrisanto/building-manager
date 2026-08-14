import { cn, getFormattedImageUrl } from "@/app/utils";
import Image from 'next/image'

interface ImageProps {
  img: string
  alt?: string
  classDiv?: string
  classImg?: string
  width?: number
  height?: number
  sizes?: string
  priority?: boolean
  loading?: 'lazy' | 'eager'
  objectFit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down'
  objectPosition?: string
}


export default function Img({
  img,
  alt = "image",
  classDiv = "",
  classImg = "",
  width,
  height,
}: ImageProps) {
  const imageUrl = getFormattedImageUrl(img);

  if (!imageUrl) return null;

  return (
    <div className={cn("relative", classDiv)}>
      {width && height ? (
        <Image
          src={imageUrl}
          alt={alt}
          width={width}
          height={height}
          className={classImg}
          loading="lazy"
        />
      ) : (
        <Image
          src={imageUrl}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 400px"
          className={classImg}
          loading="lazy"
        />
      )}
    </div>
  );
}
