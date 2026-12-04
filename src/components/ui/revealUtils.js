import { useEffect, useRef, useState } from 'react';

const getPrefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);

export function useInViewOnce({ threshold = 0.12, rootMargin = '0px 0px -40px 0px' } = {}) {
  const ref = useRef(null);
  const [prefersReduced, setPrefersReduced] = useState(getPrefersReducedMotion);
  const [isVisible, setIsVisible] = useState(getPrefersReducedMotion);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsVisible(true);
      return undefined;
    }

    const mediaQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => {
      const reduced = Boolean(mediaQuery?.matches);
      setPrefersReduced(reduced);
      if (reduced) setIsVisible(true);
    };

    if (mediaQuery?.matches || typeof IntersectionObserver === 'undefined') {
      setPrefersReduced(Boolean(mediaQuery?.matches));
      setIsVisible(true);
      return undefined;
    }

    mediaQuery?.addEventListener?.('change', onMotionChange);

    const node = ref.current;
    if (!node) {
      setIsVisible(true);
      return () => mediaQuery?.removeEventListener?.('change', onMotionChange);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(node);

    return () => {
      mediaQuery?.removeEventListener?.('change', onMotionChange);
      observer.disconnect();
    };
  }, [threshold, rootMargin]);

  return [ref, isVisible, prefersReduced];
}

export function getStaggerDelay(index, stepMs = 120) {
  return Math.max(0, Number(index) || 0) * stepMs;
}

export function staggerStageProps(inView, prefersReduced, delay = 0) {
  return {
    style: prefersReduced
      ? undefined
      : {
          transitionDelay: `${delay}ms`,
          transitionDuration: '600ms',
          transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
    className: `transition-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
      inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
    }`,
  };
}
