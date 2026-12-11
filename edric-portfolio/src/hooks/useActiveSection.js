import { useEffect, useState } from 'react';

export function useActiveSection(sectionIds) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home');

  useEffect(() => {
    const observers = [];
    const visibleMap = new Map();

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            visibleMap.set(id, entry.isIntersecting ? entry.intersectionRatio : 0);
          });

          let bestId = activeSection;
          let bestRatio = 0;

          visibleMap.forEach((ratio, sectionId) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = sectionId;
            }
          });

          if (bestRatio > 0) {
            setActiveSection(bestId);
          }
        },
        {
          rootMargin: '-20% 0px -55% 0px',
          threshold: [0.1, 0.25, 0.5],
        }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((observer) => observer.disconnect());
    };
  }, [sectionIds]);

  return activeSection;
}