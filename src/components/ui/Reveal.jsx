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

  const transformStyle =
    direction === 'up'
      ? isVisible
        ? 'translate-y-0 opacity-100'
        : 'translate-y-4 opacity-0'
      : isVisible
        ? 'opacity-100'
        : 'opacity-0';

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
