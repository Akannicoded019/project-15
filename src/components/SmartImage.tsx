import { useState } from 'react';

type SmartImageProps = {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ratio?: string;
  priority?: boolean;
  sizes?: string;
};

export function SmartImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  ratio,
  priority = false,
  sizes,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-neutral-200 ${
        ratio ? ratio : ''
      } ${className}`}
    >
      {!errored ? (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          className={`h-full w-full object-cover transition-all duration-[900ms] ease-out ${
            loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-md'
          } ${imgClassName}`}
        />
      ) : (
        <div className="h-full w-full bg-gradient-to-br from-neutral-300 via-neutral-400 to-neutral-500" />
      )}

      {!loaded && !errored && (
        <div className="absolute inset-0 animate-pulse bg-neutral-200/70" />
      )}
    </div>
  );
}
