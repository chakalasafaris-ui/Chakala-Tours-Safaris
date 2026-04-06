/**
 * Smoothly scrolls to a target Y position with a custom duration and easing.
 * @param targetY The target vertical scroll position
 * @param duration The duration of the scroll animation in milliseconds
 */
export const smoothScrollTo = (targetY: number, duration: number = 800): void => {
  const startY = window.pageYOffset;
  const difference = targetY - startY;
  const startTime = performance.now();

  const step = (currentTime: number): void => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // EaseInOutCubic function
    const ease = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    
    window.scrollTo(0, startY + (difference * ease));

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  };

  requestAnimationFrame(step);
};

/**
 * Scrolls to a specific element by its selector, accounting for a header offset.
 * @param selector The CSS selector of the target element
 * @param offset The offset from the top (e.g., header height)
 */
export const scrollToElement = (selector: string, offset: number = 80): void => {
  if (selector === '#home' || selector === '#') {
    smoothScrollTo(0);
    return;
  }

  const element = document.querySelector(selector);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    smoothScrollTo(offsetPosition);
  }
};
