// src/hooks/useInfiniteScroll.ts

import { useEffect, useRef } from "react";

interface Props {
  hasMore: boolean;
  loadMore: () => void;
}

export const useInfiniteScroll = ({ hasMore, loadMore }: Props) => {
  const observerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!observerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && hasMore) {
          loadMore();
        }
      },
      { threshold: 1 }
    );

    observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [hasMore, loadMore]);

  return observerRef;
};
