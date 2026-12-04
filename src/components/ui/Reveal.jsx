import { useInViewOnce } from './revealUtils.js';

export default function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  threshold = 0.12,
  as: Tag = 'div',
}) {
  const [ref, isVisible, prefersReduced] = useInViewOnce({ threshold });

  const hiddenByDirection = {
    up: 'translate-y-4 opacity-0',
    left: '-translate-x-6 opacity-0',
    right: 'translate-x-6 opacity-0',
    fade: 'opacity-0',
  };

  const transformStyle = isVisible
    ? direction === 'fade'
      ? 'opacity-100'
      : 'translate-x-0 translate-y-0 opacity-100'
    : hiddenByDirection[direction] || hiddenByDirection.up;

  return (
    <Tag
      ref={ref}
      style={
        prefersReduced
          ? undefined
          : {
              transitionDelay: `${delay}ms`,
              transitionDuration: '700ms',
              transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`transition-[opacity,transform] motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${transformStyle} ${className}`}
    >
      {children}
    </Tag>
  );
}
