import { useEffect, useState } from 'react';

export function usePageLoad() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Trigger after paint
    requestAnimationFrame(() => {
      setIsLoaded(true);
    });
  }, []);

  return isLoaded;
}
