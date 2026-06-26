import { useState, useEffect, useRef } from 'react';

export function useCountUp(target, duration = 2000) {
  const [count, setCount] = useState(0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimatedRef.current) {
        hasAnimatedRef.current = true;

        const startTime = Date.now();
        const animate = () => {
          const elapsed = Date.now() - startTime;
          const progress = Math.min(elapsed / duration, 1);
          setCount(Math.floor(target * progress));

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        animate();
      }
    });

    const element = document.currentScript?.previousElementSibling;
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [target, duration]);

  return count;
}
