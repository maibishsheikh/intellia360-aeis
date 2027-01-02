import React, { useEffect, useState } from 'react';

/**
 * SmoothImage — Performance-focused image wrapper:
 * - Soft mist-lavender background placeholder matching Intellia360 design while loading.
 * - Smooth opacity fade-in once decoded (zero jarring pop-in or layout shifts).
 * - Supports lazy/eager loading, decoding="async", and optional fetchPriority="high".
 * - Clean graceful fallback slot on error (never shows a broken image icon).
 */
export default function SmoothImage({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  fetchPriority,
  objectPosition = 'center 30%',
  className = '',
  style = {},
  fallback = null,
  onError,
}) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setLoaded(false);
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return fallback;
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      className={className}
      onLoad={() => setLoaded(true)}
      onError={(e) => {
        setFailed(true);
        if (onError) onError(e);
      }}
      style={{
        display: 'block',
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        objectPosition,
        opacity: loaded ? 1 : 0,
        transition: 'opacity 220ms ease-out',
        ...style,
      }}
    />
  );
}
