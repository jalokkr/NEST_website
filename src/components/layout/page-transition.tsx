'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const prevChildrenRef = useRef<React.ReactNode>(children);
  const prevPathRef = useRef<string>(pathname);
  const timeoutRef = useRef<number | null>(null);

  const [prevChildren, setPrevChildren] = useState<React.ReactNode | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [showNext, setShowNext] = useState(true);

  useEffect(() => {
    // Cleanup any pending transition timers
    if (timeoutRef.current) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    // Start crossfade when route changes
    if (pathname !== prevPathRef.current) {
      setPrevChildren(prevChildrenRef.current);
      setIsTransitioning(true);
      setShowNext(false);

      // Ensure next page fades in after paint
      requestAnimationFrame(() => setShowNext(true));

      timeoutRef.current = window.setTimeout(() => {
        setPrevChildren(null);
        setIsTransitioning(false);
        timeoutRef.current = null;
      }, 280);
    }

    // After render, update "previous" refs to the latest page
    prevChildrenRef.current = children;
    prevPathRef.current = pathname;

    return () => {
      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [pathname, children]);

  return (
    <div className="relative min-h-full">
      {prevChildren && (
        <div
          className={cn(
            'pointer-events-none absolute inset-0 transition-opacity duration-300 ease-in-out',
            isTransitioning ? 'opacity-0' : 'opacity-100'
          )}
        >
          {prevChildren}
        </div>
      )}
      <div
        className={cn(
          'relative transition-opacity duration-300 ease-in-out',
          isTransitioning ? (showNext ? 'opacity-100' : 'opacity-0') : 'opacity-100'
        )}
      >
        {children}
      </div>
    </div>
  );
}

