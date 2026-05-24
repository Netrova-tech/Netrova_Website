import { ReactNode, CSSProperties, useEffect, useRef, useState } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';

interface Props {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  threshold?: number;
  className?: string;
  style?: CSSProperties;
}

export default function ScrollReveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 800,
  distance = 80,
  threshold = 0.08,
  className = '',
  style = {},
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.unobserve(el); } },
      { threshold, rootMargin: '0px 0px -80px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const hidden: CSSProperties = {
    up:    { opacity: 0, transform: `translateY(${distance}px) scale(0.95)` },
    down:  { opacity: 0, transform: `translateY(-${distance}px) scale(0.95)` },
    left:  { opacity: 0, transform: `translateX(${distance}px) scale(0.97)` },
    right: { opacity: 0, transform: `translateX(-${distance}px) scale(0.97)` },
    scale: { opacity: 0, transform: `scale(0.8)` },
    fade:  { opacity: 0, transform: `translateY(20px)` },
  }[direction];

  const shown: CSSProperties = { opacity: 1, transform: 'translateY(0) translateX(0) scale(1)' };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(visible ? shown : hidden),
        transition: `opacity ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform ${duration}ms cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
        willChange: 'opacity, transform',
        ...style,
      }}
    >
      {children}
    </div>
  );
}