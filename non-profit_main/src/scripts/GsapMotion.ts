import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

let initialized = false;

function isTouchOnlyDevice(): boolean {
  return window.matchMedia("(hover: none) and (pointer: coarse)").matches;
}

function initSplitHeadlines(): void {
  const headings = document.querySelectorAll<HTMLElement>('[data-motion="split-headline"]');
  headings.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          autoSplit: true,
          aria: "none",
          onSplit(self) {
            return gsap.from(self.lines, {
              yPercent: 105,
              duration: 0.72,
              ease: "power3.out",
              stagger: 0.08,
              force3D: true,
              clearProps: "transform",
            });
          },
        });
      },
    });
  });
}

function initTextRise(): void {
  const blocks = document.querySelectorAll<HTMLElement>('[data-motion="text-rise"]');
  blocks.forEach((el) => {
    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.from(el, {
          y: 16,
          opacity: 0,
          duration: 0.62,
          ease: "power3.out",
          force3D: true,
          clearProps: "transform,opacity",
        });
      },
    });
  });
}

function initCountUpMetrics(): void {
  const counters = document.querySelectorAll<HTMLElement>('[data-motion="count-up"]');
  counters.forEach((el) => {
    const raw = (el.dataset.target ?? el.textContent ?? "").trim();
    const match = raw.match(/^([^0-9]*)([0-9][0-9,]*)([^0-9]*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const hasComma = numStr.includes(",");
    const target = Number.parseInt(numStr.replace(/,/g, ""), 10);
    if (!Number.isFinite(target) || target <= 0) return;

    const proxy = { value: 0 };

    ScrollTrigger.create({
      trigger: el,
      start: "top 90%",
      once: true,
      onEnter: () => {
        gsap.to(proxy, {
          value: target,
          duration: 1.35,
          ease: "power2.out",
          onUpdate: () => {
            const current = Math.round(proxy.value);
            const formatted = hasComma ? current.toLocaleString("en-US") : String(current);
            el.textContent = `${prefix}${formatted}${suffix}`;
          },
          onComplete: () => {
            el.textContent = raw;
          },
        });
      },
    });
  });
}

function initChapterGroups(): void {
  const groups = document.querySelectorAll<HTMLElement>('[data-motion="chapter-group"]');
  groups.forEach((group) => {
    const items = group.querySelectorAll<HTMLElement>("[data-motion-item]");
    if (items.length === 0) return;

    ScrollTrigger.create({
      trigger: group,
      start: "top 88%",
      once: true,
      onEnter: () => {
        gsap.from(items, {
          y: 20,
          opacity: 0,
          duration: 0.62,
          ease: "power3.out",
          stagger: 0.07,
          force3D: true,
          clearProps: "transform,opacity",
        });
      },
    });
  });
}

function initImageParallax(): void {
  const stages = document.querySelectorAll<HTMLElement>(
    '[data-motion="curtain-stage"], [data-motion="image-parallax"]',
  );
  stages.forEach((stage) => {
    const media = stage.querySelector<HTMLElement>("[data-motion-media]");
    if (!media) return;

    gsap.fromTo(
      media,
      { scale: 1.34, yPercent: -15.5 },
      {
        scale: 1.34,
        yPercent: 15.5,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.18,
          invalidateOnRefresh: true,
        },
      },
    );

    const img = media.querySelector("img");
    if (img && !img.complete) {
      img.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
    }
  });
}

function initMagneticCtas(): () => void {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || isTouchOnlyDevice()) return () => {};

  const cleanups: Array<() => void> = [];
  const targets = document.querySelectorAll<HTMLElement>('[data-motion="magnetic-cta"]');

  targets.forEach((el) => {
    if (el.closest("#mobile-nav-container")) return;

    const xTo = gsap.quickTo(el, "x", {
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: 0.35,
      ease: "power3.out",
      overwrite: "auto",
    });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const dx = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * 10;
      const dy = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
      xTo(gsap.utils.clamp(-5, 5, dx));
      yTo(gsap.utils.clamp(-4, 4, dy));
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", onMove, { passive: true });
    el.addEventListener("mouseleave", onLeave, { passive: true });
    cleanups.push(() => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

function bindDesktopLenis(): () => void {
  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    gestureOrientation: "vertical",
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
  });

  lenis.on("scroll", () => {
    ScrollTrigger.update();
  });
  const onTick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(500, 33);

  const onAnchorClick = (e: MouseEvent) => {
    const targetNode = e.target as HTMLElement | null;
    const link = targetNode?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const section = document.querySelector<HTMLElement>(hash);
    if (!section) return;
    e.preventDefault();
    lenis.scrollTo(section, { offset: -96 });
  };

  document.addEventListener("click", onAnchorClick);
  (window as Window & { __lenisActive?: boolean }).__lenisActive = true;

  return () => {
    document.removeEventListener("click", onAnchorClick);
    gsap.ticker.remove(onTick);
    lenis.destroy();
    (window as Window & { __lenisActive?: boolean }).__lenisActive = false;
  };
}

export function initGsapMotion(): void {
  if (initialized) return;
  initialized = true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  initSplitHeadlines();
  initTextRise();
  initCountUpMetrics();
  initChapterGroups();

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    if (isTouchOnlyDevice()) return;

    const cleanupLenis = bindDesktopLenis();
    const cleanupMagnetic = initMagneticCtas();
    initImageParallax();

    return () => {
      cleanupMagnetic();
      cleanupLenis();
    };
  });

  ScrollTrigger.refresh();
}
