import { useEffect, useRef, useState } from 'react';

export function ScrollSection({ id, className = '', children, as = 'section' }) {
  const ref = useRef(null);
  const [exitStyle, setExitStyle] = useState({ opacity: 1, filter: 'blur(0px)' });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      // Gradually blur and fade as the section exits through the top of the viewport
      if (rect.top < 0 && rect.height > 0) {
        const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.65)));
        const blur = (progress * 8).toFixed(2);
        const opacity = (1 - progress * 0.7).toFixed(3);
        setExitStyle({
          opacity: Number(opacity),
          filter: `blur(${blur}px)`,
        });
      } else {
        setExitStyle((prev) =>
          prev.opacity === 1 && prev.filter === 'blur(0px)'
            ? prev
            : { opacity: 1, filter: 'blur(0px)' }
        );
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const Tag = as;

  return (
    <Tag id={id} ref={ref} className={className}>
      <div
        style={exitStyle}
        className="w-full transition-[filter,opacity] duration-150 ease-out will-change-[filter,opacity]"
      >
        {children}
      </div>
    </Tag>
  );
}
