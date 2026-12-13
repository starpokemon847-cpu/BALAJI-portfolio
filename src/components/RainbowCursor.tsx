import { useEffect, useRef } from 'react';

export function RainbowCursor() {
  const arrowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch) return;

    const prevCursor = document.body.style.cursor;
    document.body.style.cursor = 'none';

    const handleMove = (e: MouseEvent) => {
      if (arrowRef.current) {
        arrowRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        arrowRef.current.style.opacity = '1';
      }
    };

    const handleLeave = () => {
      if (arrowRef.current) {
        arrowRef.current.style.opacity = '0';
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      document.body.style.cursor = prevCursor;
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  return (
    <div
      ref={arrowRef}
      aria-hidden="true"
      className="no-print"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        opacity: 0,
        transition: 'opacity 0.15s ease',
        filter: 'drop-shadow(0 0 8px rgba(168, 85, 247, 0.85))',
      }}
    >
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
        <defs>
          <linearGradient id="rainbowArrowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f43f5e">
              <animate
                attributeName="stop-color"
                values="#f43f5e;#f59e0b;#22c55e;#06b6d4;#a855f7;#ec4899;#f43f5e"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="50%" stopColor="#06b6d4">
              <animate
                attributeName="stop-color"
                values="#06b6d4;#a855f7;#ec4899;#f43f5e;#f59e0b;#22c55e;#06b6d4"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
            <stop offset="100%" stopColor="#a855f7">
              <animate
                attributeName="stop-color"
                values="#a855f7;#ec4899;#f43f5e;#f59e0b;#22c55e;#06b6d4;#a855f7"
                dur="3s"
                repeatCount="indefinite"
              />
            </stop>
          </linearGradient>
        </defs>
        <path
          d="M3 2L20 11.5L12.2 13.6L9.5 21.5L3 2Z"
          fill="url(#rainbowArrowGrad)"
          stroke="#ffffff"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
