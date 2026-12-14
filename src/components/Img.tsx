import { use } from 'react';
import { encodePath, optimizeImage } from '../lib/images';

type Props = {
  src?: string;
  alt?: string;
  className?: string;
  /**
   * how wide the image is shown (the `sizes` attribute); needed for raster images. A function
   * gets the image's width and height, for images shown at a fixed height.
   */
  sizes?: string | ((width: number, height: number) => string);
  loading?: 'lazy' | 'eager';
};

/**
 * Image. Raster images in src/assets/images are served as WebP in several widths
 * (src/lib/images.ts); `sizes` tells the browser which width it needs.
 */
export default function Img({ src, alt = '', className, sizes = '100vw', loading = 'lazy' }: Props) {
  if (!src) return null;
  // Astro's React renderer waits for this (renders to a stream and waits until all is ready)
  const image = use(optimizeImage(src));
  return (
    <img
      src={image ? image.src : encodePath(src)}
      loading={loading}
      alt={alt}
      sizes={image ? (typeof sizes === 'function' ? sizes(image.width, image.height) : sizes) : undefined}
      srcSet={image?.srcset}
      width={image?.width}
      height={image?.height}
      style={image ? { aspectRatio: image.aspectRatio } : undefined}
      className={className || undefined}
    />
  );
}
