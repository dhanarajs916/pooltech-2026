import {
  useState,
  useEffect,
  useRef,
  type ImgHTMLAttributes,
  type ReactNode,
  type SyntheticEvent,
} from 'react';

interface LazyImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, 'placeholder'> {
  wrapperClassName?: string;
  placeholderClassName?: string;
  fallback?: ReactNode;
}

export default function LazyImage({
  src,
  alt = '',
  className = '',
  wrapperClassName = '',
  placeholderClassName = '',
  loading = 'lazy',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  fallback = null,
  onLoad,
  onError,
  ...rest
}: LazyImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const handleLoad = (e: SyntheticEvent<HTMLImageElement>) => {
    setLoaded(true);
    onLoad?.(e);
  };

  const handleError = (e: SyntheticEvent<HTMLImageElement>) => {
    setFailed(true);
    onError?.(e);
  };

  if (failed && fallback) {
    return <>{fallback}</>;
  }

  return (
    <div className={`relative overflow-hidden ${wrapperClassName}`}>
      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className={`lazy-shimmer-bg absolute inset-0 pointer-events-none ${placeholderClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy={referrerPolicy}
        onLoad={handleLoad}
        onError={handleError}
        className={`${className} transition-opacity duration-300 ease-out ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...rest}
      />
    </div>
  );
}
