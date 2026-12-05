import Lenis from 'lenis';

export function isTouchCapable(): boolean {
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0
  );
}

/**
 * Creates a Desktop-only Lenis instance with #hash anchor scroll handling.
 */
export function createDesktopLenis(autoRaf: boolean): { lenis: Lenis; destroy: () => void } {
  const lenis = new Lenis({
    duration: 1.0,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothWheel: true,
    wheelMultiplier: 1.0,
    syncTouch: false,
    touchMultiplier: 0,
    autoRaf,
  });

  const handleAnchorClick = (event: MouseEvent) => {
    const link = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -96 });
  };

  const handleProgrammaticScroll = (event: Event) => {
    const customEvent = event as CustomEvent<{ target?: HTMLElement | string; offset?: number }>;
    const target = customEvent.detail?.target;
    if (!target) return;
    lenis.scrollTo(target, { offset: customEvent.detail?.offset ?? -112 });
  };

  document.addEventListener('click', handleAnchorClick);
  window.addEventListener('lenis:scrollTo', handleProgrammaticScroll);

  return {
    lenis,
    destroy: () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('lenis:scrollTo', handleProgrammaticScroll);
      lenis.destroy();
    },
  };
}

/**
 * Initializes standalone Desktop-only Lenis on routes without GSAP choreography.
 */
export function initDesktopLenis(): () => void {
  const mq = window.matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
  let activeDestroy: (() => void) | null = null;

  const sync = () => {
    activeDestroy?.();
    activeDestroy = null;
    if (mq.matches && !isTouchCapable()) {
      activeDestroy = createDesktopLenis(true).destroy;
    }
  };

  sync();
  mq.addEventListener('change', sync);

  return () => {
    mq.removeEventListener('change', sync);
    activeDestroy?.();
    activeDestroy = null;
  };
}
