import React, { useEffect, useRef, useState, Suspense } from 'react';

interface LazySectionProps {
  children: React.ReactNode;
  minHeight?: string;
  rootMargin?: string;
  id?: string;
}

/**
 * Progressive below-the-fold lazy section wrapper.
 * Mounts child bundles and DOM subtrees only when approaching the viewport,
 * keeping initial paint ultra-fast and scroll 60fps smooth on mobile & low-end devices.
 */
export const LazySection: React.FC<LazySectionProps> = ({
  children,
  minHeight = '320px',
  rootMargin = '380px 0px',
  id,
}) => {
  const [shouldRender, setShouldRender] = useState(false);
  const hostRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || shouldRender) return;

    if (typeof IntersectionObserver === 'undefined') {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldRender, rootMargin]);

  return (
    <div id={id} ref={hostRef} className="mm-cv-auto">
      {shouldRender ? (
        <Suspense fallback={<div style={{ minHeight }} className="w-full bg-white/0" />}>
          {children}
        </Suspense>
      ) : (
        <div style={{ minHeight }} className="w-full bg-white/0" aria-hidden="true" />
      )}
    </div>
  );
};
