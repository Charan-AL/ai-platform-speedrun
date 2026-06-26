import { useEffect, useRef } from 'react';

export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -100px 0px',
    triggerOnce = true
  } = options;

  useEffect(() => {
    if (!ref.current) return;

    const element = ref.current;
    element.style.opacity = '0';
    element.style.transform = 'translateY(40px)';

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        element.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        element.style.opacity = '1';
        element.style.transform = 'translateY(0)';

        if (triggerOnce) {
          observer.unobserve(element);
        }
      } else if (!triggerOnce) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(40px)';
      }
    }, { threshold, rootMargin });

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce]);

  return ref;
}
