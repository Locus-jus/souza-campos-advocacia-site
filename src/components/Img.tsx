'use client';

import nextConfig from '../../next.config';

const basePath = (nextConfig as Record<string, unknown>).basePath as string ?? '';

type ImgProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  fill?: boolean;
  priority?: boolean;
  fetchPriority?: string;
  sizes?: string;
};

export function Img({
  src,
  alt,
  fill,
  priority,
  fetchPriority,
  className,
  style,
  ...props
}: ImgProps) {
  const resolved = typeof src === 'string' ? `${basePath}${src}` : src;

  return (
    <img
      src={resolved}
      alt={alt}
      className={className}
      style={
        fill
          ? {
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover' as const,
              ...style,
            }
          : style
      }
      fetchPriority={fetchPriority as 'high' | 'low' | 'auto' | undefined}
      loading={priority ? undefined : 'lazy'}
      decoding="async"
      {...props}
    />
  );
}
