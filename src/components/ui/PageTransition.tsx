'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * A brief wash over the page when the route changes, so moving between the
 * homepage and the catalogue, practice, about or contact pages never flashes.
 * It is purely visual: pointer-events are off, the back button is untouched,
 * and a hard refresh paints no overlay at all.
 */
export default function PageTransition() {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const [washing, setWashing] = useState(false);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    setWashing(true);
    const timer = window.setTimeout(() => setWashing(false), 380);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!washing) return null;
  return <div aria-hidden className="route-wash" />;
}
