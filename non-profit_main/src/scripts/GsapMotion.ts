/* byDDLK V4 DNA | Preset: 73 | Tier: 3 | Motion: ProtectedGSAP+Lenis */
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
CustomEase.create("osmo-ease", "0.625, 0.05, 0, 1");
ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });

let initialized = false;
let activeLenis: Lenis | null = null;

function isTouchOnlyDevice(): boolean {
  return (
    window.matchMedia("(hover: none) and (pointer: coarse)").matches ||
    window.matchMedia("(pointer: coarse)").matches
  );
}

function bindHeroExitParallax(el: HTMLElement): void {
  const bg = el.querySelector<HTMLElement>("[data-motion-hero-bg]");
  const fg = el.querySelector<HTMLElement>("[data-motion-hero-fg]");
  if (!bg && !fg) return;

  if (bg) {
    gsap.fromTo(
      bg,
      { yPercent: 0, scale: 1 },
      {
        yPercent: 10,
        scale: 1.06,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      },
    );
  }

  if (fg) {
    gsap.fromTo(
      fg,
      { yPercent: 0 },
      {
        yPercent: -6,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

function bindAboutHeroStory(section: HTMLElement): void {
  const fg = section.querySelector<HTMLElement>("[data-motion-hero-fg]");
  const thread = section.querySelector<HTMLElement>("[data-motion-story-thread]");
  const frame = section.querySelector<HTMLElement>("[data-motion-bleed-frame]");
  const media = section.querySelector<HTMLElement>("[data-motion-hero-bg]");
  const caption = section.querySelector<HTMLElement>("[data-motion-story-caption]");
  if (!frame) return;

  const storyTl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: () => `+=${Math.round(frame.offsetTop * 0.95 + 140)}`,
      scrub: 0.35,
      invalidateOnRefresh: true,
    },
  });

  if (fg) {
    storyTl.to(fg, { yPercent: -10, opacity: 0.45, scale: 0.985, ease: "none", force3D: true }, 0);
  }
  if (thread) {
    storyTl.fromTo(
      thread,
      { scaleY: 0.35, transformOrigin: "top center" },
      { scaleY: 1, ease: "none", force3D: true },
      0,
    );
  }

  storyTl.fromTo(
    frame,
    { clipPath: "inset(0px 6.5% 0px 6.5%)" },
    { clipPath: "inset(0px 0% 0px 0%)", ease: "power1.out" },
    0.05,
  );

  if (media) {
    gsap.fromTo(
      media,
      { scale: 1.12, yPercent: -4 },
      {
        scale: 1,
        yPercent: 6,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: frame,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.3,
          invalidateOnRefresh: true,
        },
      },
    );
  }

  if (caption) {
    gsap.fromTo(
      caption,
      { y: 14, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.65,
        ease: "osmo-ease",
        force3D: true,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: caption, start: "top 92%", once: true },
      },
    );
  }
}

function bindPinnedSplit(section: HTMLElement): void {
  const pinEl = section.querySelector<HTMLElement>("[data-motion-pin]");
  const stackEl = section.querySelector<HTMLElement>("[data-motion-stack]");
  if (!pinEl || !stackEl) return;

  const progressEl = section.querySelector<HTMLElement>("[data-motion-progress]");
  const readoutEl = section.querySelector<HTMLElement>("[data-motion-pin-readout]");
  const steps = Array.from(stackEl.querySelectorAll<HTMLElement>("[data-motion-step]"));

  if (progressEl) {
    gsap.set(progressEl, { scaleY: 0, transformOrigin: "top center" });
  }

  const getPinDistance = () => Math.max(1, stackEl.offsetHeight - pinEl.offsetHeight);

  const updateReadout = (idx: number) => {
    if (!readoutEl || steps.length === 0) return;
    const clampedIdx = Math.max(0, Math.min(steps.length - 1, idx));
    const yearHeading = steps[clampedIdx]?.querySelector("p")?.textContent?.trim();
    if (yearHeading && yearHeading.startsWith("Year ")) {
      readoutEl.textContent = `${yearHeading} Chapter`;
    } else {
      const paddedIdx = String(clampedIdx + 1).padStart(2, "0");
      const paddedTotal = String(steps.length).padStart(2, "0");
      readoutEl.textContent = `${paddedIdx} / ${paddedTotal} Verified Chapters`;
    }
  };

  ScrollTrigger.create({
    trigger: stackEl,
    pin: pinEl,
    pinSpacing: false,
    start: "top 112px",
    end: () => `+=${getPinDistance()}`,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => {
      if (progressEl) {
        gsap.set(progressEl, { scaleY: self.progress });
      }
    },
  });

  steps.forEach((step, idx) => {
    gsap.from(step, {
      y: 16,
      duration: 0.55,
      ease: "power3.out",
      force3D: true,
      clearProps: "transform",
      scrollTrigger: {
        trigger: step,
        start: "top 86%",
        once: true,
      },
    });

    ScrollTrigger.create({
      trigger: step,
      start: "top 65%",
      end: "bottom 35%",
      onEnter: () => updateReadout(idx),
      onEnterBack: () => updateReadout(idx),
    });
  });
}

function bindFilmRollIntro(el: HTMLElement): void {
  const items = el.querySelectorAll<HTMLElement>("[data-motion-roll-item]");
  if (items.length === 0) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: el,
      start: "top 80px",
      end: "+=420",
      scrub: 1.1,
      invalidateOnRefresh: true,
    },
  });

  items.forEach((item, idx) => {
    tl.to(
      item,
      {
        rotationX: 65,
        y: -28,
        scale: 0.88,
        opacity: 0.12,
        ease: "power3.inOut",
        transformOrigin: "center top",
        force3D: true,
      },
      idx * 0.08,
    );
  });
}

function bindProgramAperture(trackSection: HTMLElement, cleanups: Array<() => void>): void {
  const aperture = trackSection.querySelector<HTMLElement>("[data-motion-aperture]");
  const panels = Array.from(
    trackSection.querySelectorAll<HTMLElement>("[data-motion-chapter-panel]"),
  );
  if (!aperture || panels.length === 0) return;

  const progressEl = trackSection.querySelector<HTMLElement>("[data-motion-rail-progress]");
  const indexEl = trackSection.querySelector<HTMLElement>("[data-motion-rail-index]");
  const chapterBtns = Array.from(
    trackSection.querySelectorAll<HTMLButtonElement>("[data-motion-chapter-btn]"),
  );

  if (progressEl) {
    gsap.set(progressEl, { scaleX: 0, transformOrigin: "left center" });
  }

  gsap.set(aperture, { clipPath: "inset(14% 20% 14% 20%)" });

  panels.forEach((panel, idx) => {
    const media = panel.querySelector<HTMLElement>("[data-motion-panel-media]");
    const curtain = panel.querySelector<HTMLElement>("[data-motion-curtain]");

    if (idx === 0) {
      gsap.set(panel, { zIndex: 1, clipPath: "inset(0% 0% 0% 0%)" });
      if (media) gsap.set(media, { scale: 1.12, force3D: true });
      if (curtain) gsap.set(curtain, { clipPath: "inset(100% 0% 0% 0%)", y: 24 });
    } else {
      gsap.set(panel, { zIndex: idx + 1, clipPath: "inset(100% 0% 0% 0%)" });
      if (media) gsap.set(media, { scale: 1.1, force3D: true });
      if (curtain) gsap.set(curtain, { y: 24 });
    }
  });

  const setActiveChapterUi = (activeIdx: number) => {
    if (indexEl) {
      indexEl.textContent = `${activeIdx + 1} / ${panels.length}`;
    }
    chapterBtns.forEach((btn, idx) => {
      const isActive = idx === activeIdx;
      btn.classList.toggle("border-accent-amber", isActive);
      btn.classList.toggle("bg-surface-forest", isActive);
      btn.classList.toggle("text-accent-amber", isActive);
      btn.classList.toggle("border-white/18", !isActive);
      btn.classList.toggle("bg-transparent", !isActive);
      btn.classList.toggle("text-ink-inverse-muted", !isActive);
    });
  };

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: trackSection,
      start: "top 75%",
      end: "bottom bottom",
      scrub: 1.0,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        if (progressEl) {
          gsap.set(progressEl, { scaleX: self.progress });
        }
        const p = self.progress;
        const activeIdx = p < 0.3 ? 0 : p < 0.54 ? 1 : p < 0.78 ? 2 : 3;
        setActiveChapterUi(activeIdx);
      },
    },
  });

  const media0 = panels[0]?.querySelector<HTMLElement>("[data-motion-panel-media]");
  const curtain0 = panels[0]?.querySelector<HTMLElement>("[data-motion-curtain]");

  tl.to(
    aperture,
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "expo.out",
      duration: 0.16,
    },
    0,
  );
  if (media0) {
    tl.to(media0, { scale: 1.02, ease: "expo.out", duration: 0.18, force3D: true }, 0);
  }
  if (curtain0) {
    tl.to(
      curtain0,
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        ease: "expo.out",
        duration: 0.14,
        force3D: true,
      },
      0.06,
    );
  }

  const chapterStarts = [0.28, 0.52, 0.76];
  panels.slice(1).forEach((panel, sliceIdx) => {
    const startAt = chapterStarts[sliceIdx] ?? 0.28 + sliceIdx * 0.24;
    const media = panel.querySelector<HTMLElement>("[data-motion-panel-media]");
    const curtain = panel.querySelector<HTMLElement>("[data-motion-curtain]");

    tl.to(
      panel,
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "power3.inOut",
        duration: 0.09,
      },
      startAt,
    );

    if (media) {
      tl.to(media, { scale: 1.02, ease: "power2.out", duration: 0.12, force3D: true }, startAt);
    }

    if (curtain) {
      tl.to(
        curtain,
        {
          y: 0,
          ease: "power3.out",
          duration: 0.09,
          force3D: true,
        },
        startAt + 0.03,
      );
    }
  });

  tl.to({}, { duration: 0.12 }, 0.88);

  const targetProgress = [0.22, 0.44, 0.68, 0.92];
  chapterBtns.forEach((btn, idx) => {
    const onClick = () => {
      const st = tl.scrollTrigger;
      if (!st) return;
      const frac = targetProgress[idx] ?? 0.24;
      const targetY = st.start + (st.end - st.start) * frac;
      if (activeLenis) {
        activeLenis.scrollTo(targetY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    };
    btn.addEventListener("click", onClick);
    cleanups.push(() => btn.removeEventListener("click", onClick));
  });
}

function bindArchChronicle(section: HTMLElement, cleanups: Array<() => void>): void {
  const archLeft = section.querySelector<HTMLElement>("[data-motion-arch-left]");
  const archRight = section.querySelector<HTMLElement>("[data-motion-arch-right]");
  const steps = Array.from(section.querySelectorAll<HTMLElement>("[data-motion-arch-step]"));
  const plates = Array.from(section.querySelectorAll<HTMLElement>("[data-motion-arch-plate]"));
  if (!archLeft || !archRight || plates.length === 0) return;

  plates.forEach((plate, idx) => {
    const order = plate.dataset.index;
    const zVal = order ? Number.parseInt(order, 10) : plates.length - idx;
    gsap.set(plate, { zIndex: zVal, clipPath: "inset(0% 0% 0% 0%)" });

    const media = plate.querySelector<HTMLElement>("[data-motion-arch-media]");
    if (media) {
      gsap.set(media, { scale: 1.1, yPercent: idx === 0 ? 0 : 4, force3D: true });
    }
  });

  const getPinDist = () => Math.max(1, archLeft.offsetHeight - archRight.offsetHeight);

  const mainTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: archLeft,
      start: "top 80px",
      end: () => `+=${getPinDist()}`,
      scrub: true,
      invalidateOnRefresh: true,
    },
  });

  plates.forEach((plate, idx) => {
    const nextPlate = plates[idx + 1];
    if (!nextPlate) return;

    const currentMedia = plate.querySelector<HTMLElement>("[data-motion-arch-media]");
    const nextMedia = nextPlate.querySelector<HTMLElement>("[data-motion-arch-media]");
    const nextTone = steps[idx + 1]?.dataset.tone;

    const segTl = gsap.timeline();

    if (nextTone) {
      segTl.to(
        section,
        {
          backgroundColor: nextTone,
          duration: 1.5,
          ease: "power2.inOut",
        },
        0,
      );
    }

    segTl.to(
      plate,
      {
        clipPath: "inset(0% 0% 100% 0%)",
        duration: 1.5,
        ease: "none",
      },
      0,
    );

    if (currentMedia) {
      segTl.to(
        currentMedia,
        {
          yPercent: -5,
          duration: 1.5,
          ease: "none",
          force3D: true,
        },
        0,
      );
    }

    if (nextMedia) {
      segTl.to(
        nextMedia,
        {
          yPercent: 0,
          duration: 1.5,
          ease: "none",
          force3D: true,
        },
        0,
      );
    }

    mainTimeline.add(segTl);
  });

  cleanups.push(() => {
    section.style.backgroundColor = "";
  });
}

function bindVerticalHairline(el: HTMLElement): void {
  gsap.fromTo(
    el,
    { scaleY: 0 },
    {
      scaleY: 1,
      duration: 0.85,
      ease: "power3.out",
      transformOrigin: "top center",
      force3D: true,
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true,
      },
    },
  );
}

function bindCurtainStage(stage: HTMLElement): void {
  if (stage.closest('[data-motion="h-scroll-pin"]')) return;

  const media = stage.querySelector<HTMLElement>("[data-motion-media]");
  gsap.fromTo(
    stage,
    { clipPath: "inset(4% 2% 4% 2%)" },
    {
      clipPath: "inset(0% 0% 0% 0%)",
      ease: "none",
      scrollTrigger: {
        trigger: stage,
        start: "top 92%",
        end: "top 45%",
        scrub: 0.35,
        invalidateOnRefresh: true,
      },
    },
  );

  if (media) {
    gsap.fromTo(
      media,
      { scale: 1.16, yPercent: -7 },
      {
        scale: 1.02,
        yPercent: 7,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: stage,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

function bindCatalogRowMotion(row: HTMLElement, enableDesktopPins: boolean): void {
  const rule = row.querySelector<HTMLElement>("[data-motion-catalog-rule]");
  const frame = row.querySelector<HTMLElement>("[data-motion-catalog-frame]");
  const media = row.querySelector<HTMLElement>("[data-motion-catalog-media]");

  gsap.from(row, {
    y: 22,
    duration: 0.68,
    ease: "power3.out",
    force3D: true,
    clearProps: "transform",
    scrollTrigger: { trigger: row, start: "top 88%", once: true },
  });

  if (rule) {
    gsap.fromTo(
      rule,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 0.8,
        ease: "power3.out",
        transformOrigin: "left center",
        force3D: true,
        clearProps: "transform",
        scrollTrigger: { trigger: row, start: "top 88%", once: true },
      },
    );
  }

  if (!enableDesktopPins) return;

  if (frame) {
    gsap.fromTo(
      frame,
      { clipPath: "inset(6% 3% 6% 3%)" },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        ease: "none",
        scrollTrigger: {
          trigger: row,
          start: "top 92%",
          end: "top 48%",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      },
    );
  }

  if (media) {
    gsap.fromTo(
      media,
      { scale: 1.12, yPercent: -5 },
      {
        scale: 1.02,
        yPercent: 5,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: row,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.25,
          invalidateOnRefresh: true,
        },
      },
    );
  }
}

function bindCatalogEditorial(
  section: HTMLElement,
  enableDesktopPins: boolean,
  cleanups: Array<() => void>,
): void {
  const rows = Array.from(section.querySelectorAll<HTMLElement>("[data-motion-catalog-row]"));
  if (rows.length === 0) return;

  rows.forEach((row) => bindCatalogRowMotion(row, enableDesktopPins));

  const onCatalogUpdate = () => ScrollTrigger.refresh();
  window.addEventListener("catalog:update", onCatalogUpdate);
  cleanups.push(() => window.removeEventListener("catalog:update", onCatalogUpdate));
}

function animateMaskedTrackElement(
  el: HTMLElement,
  mode: "lines" | "words",
  delay: number,
  cleanups: Array<() => void>,
): void {
  const isWords = mode === "words";
  let hasPlayed = false;

  const split = SplitText.create(el, {
    type: isWords ? "lines, words" : "lines",
    mask: "lines",
    autoSplit: true,
    aria: "none",
    onSplit(self) {
      if (hasPlayed) return;
      hasPlayed = true;
      const targets = isWords ? self.words : self.lines;
      return gsap.fromTo(
        targets,
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: isWords ? 0.65 : 0.8,
          stagger: isWords ? 0.055 : 0.08,
          delay,
          ease: "osmo-ease",
          force3D: true,
          clearProps: "transform",
        },
      );
    },
  });

  cleanups.push(() => split.revert());
}

function bindMaskedTrackReveal(section: HTMLElement, cleanups: Array<() => void>): void {
  const tracks = Array.from(section.querySelectorAll<HTMLElement>("[data-masked-track]"));
  if (tracks.length === 0) return;

  tracks.forEach((track, idx) => {
    const rowDelay = idx * 0.06;
    ScrollTrigger.create({
      trigger: track,
      start: "top 88%",
      once: true,
      onEnter: () => {
        track.querySelectorAll<HTMLElement>("[data-split-track]").forEach((el) => {
          const mode = el.dataset.splitTrack === "words" ? "words" : "lines";
          const delay = rowDelay + (Number.parseFloat(el.dataset.splitDelay ?? "0") || 0);
          animateMaskedTrackElement(el, mode, delay, cleanups);
        });

        const cta = track.querySelector<HTMLElement>("[data-masked-cta]");
        if (cta) {
          gsap.fromTo(
            cta,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: rowDelay + 0.16,
              ease: "osmo-ease",
              force3D: true,
              clearProps: "transform,opacity",
            },
          );
        }
      },
    });
  });
}

function supportsCssViewTimeline(): boolean {
  return (
    typeof CSS !== "undefined" &&
    CSS.supports("(animation-timeline: view()) and (animation-range: entry)")
  );
}

function isBelowInitialFold(el: HTMLElement): boolean {
  return el.getBoundingClientRect().top > window.innerHeight * 0.9;
}

function bindMobileScrubbedText(el: HTMLElement): void {
  if (!isBelowInitialFold(el)) return;
  gsap.fromTo(
    el,
    { y: 14, opacity: 0.28 },
    {
      y: 0,
      opacity: 1,
      ease: "none",
      force3D: true,
      scrollTrigger: {
        trigger: el,
        start: "top 95%",
        end: "top 58%",
        scrub: 0.45,
        invalidateOnRefresh: true,
      },
    },
  );
}

function bindSplitHeadline(el: HTMLElement, isMobile: boolean): void {
  if (isMobile && (supportsCssViewTimeline() || !isBelowInitialFold(el))) return;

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
            ease: "osmo-ease",
            stagger: 0.08,
            force3D: true,
            clearProps: "transform",
          });
        },
      });
    },
  });
}

function bindTextRise(el: HTMLElement, isMobile: boolean): void {
  if (isMobile) {
    if (!supportsCssViewTimeline()) bindMobileScrubbedText(el);
    return;
  }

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
}

function bindMobileReadingFocusFallbacks(): void {
  if (supportsCssViewTimeline()) return;
  document
    .querySelectorAll<HTMLElement>('[data-mobile-text="reading-focus"]')
    .forEach((el) => bindMobileScrubbedText(el));
}

function bindCountUp(el: HTMLElement): void {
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
}

function bindChapterGroup(group: HTMLElement): void {
  const items = group.querySelectorAll<HTMLElement>("[data-motion-item]");
  if (items.length === 0) return;

  ScrollTrigger.create({
    trigger: group,
    start: "top 88%",
    once: true,
    onEnter: () => {
      gsap.from(items, {
        y: 22,
        opacity: 0,
        duration: 0.64,
        ease: "power3.out",
        stagger: 0.08,
        force3D: true,
        clearProps: "transform,opacity",
      });
    },
  });
}

function bindLeadershipParallax(
  group: HTMLElement,
  cards: HTMLElement[],
  mediaEls: HTMLElement[],
  cleanups: Array<() => void>,
): void {
  gsap.set(mediaEls, { scale: 1.08, force3D: true });

  cards.forEach((card, idx) => {
    const isCenter = idx === 1;
    gsap.fromTo(
      card,
      { y: isCenter ? 18 : -6 },
      {
        y: isCenter ? -16 : 8,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: group,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      },
    );

    const media = mediaEls[idx];
    if (!media) return;
    gsap.fromTo(
      media,
      { yPercent: isCenter ? 3.5 : -3.5 },
      {
        yPercent: isCenter ? -3.5 : 3.5,
        ease: "none",
        force3D: true,
        scrollTrigger: {
          trigger: group,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
      },
    );
  });

  cleanups.push(() => {
    gsap.set([...cards, ...mediaEls], { clearProps: "all" });
  });
}

function bindMobileLeadershipEntrance(group: HTMLElement, cards: HTMLElement[]): void {
  ScrollTrigger.create({
    trigger: group,
    start: "top 90%",
    once: true,
    onEnter: () => {
      const rules = Array.from(
        group.querySelectorAll<HTMLElement>("[data-motion-roster-rule]"),
      );
      if (rules.length > 0) {
        gsap.fromTo(
          rules,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            transformOrigin: "left center",
            clearProps: "transform",
          },
        );
      }
      gsap.from(cards, {
        y: 14,
        duration: 0.62,
        stagger: 0.08,
        ease: "power3.out",
        force3D: true,
        clearProps: "transform",
      });
    },
  });
}

function bindDesktopLeadershipEntrance(
  group: HTMLElement,
  rules: HTMLElement[],
  frames: HTMLElement[],
  mediaEls: HTMLElement[],
  copies: HTMLElement[],
): void {
  ScrollTrigger.create({
    trigger: group,
    start: "top 84%",
    once: true,
    onEnter: () => {
      gsap.fromTo(
        rules,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          transformOrigin: "left center",
          force3D: true,
          clearProps: "transform",
        },
      );
      gsap.fromTo(
        frames,
        { clipPath: "inset(16% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.95,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "clipPath",
        },
      );
      gsap.fromTo(
        mediaEls,
        { scale: 1.15 },
        {
          scale: 1.08,
          duration: 1.05,
          stagger: 0.12,
          ease: "power2.out",
          force3D: true,
          overwrite: "auto",
        },
      );
      gsap.from(copies, {
        y: 18,
        opacity: 0,
        duration: 0.72,
        stagger: 0.12,
        ease: "power3.out",
        force3D: true,
        clearProps: "transform,opacity",
      });
    },
  });
}

function bindLeadershipRoster(
  group: HTMLElement,
  enableDesktopMotion: boolean,
  cleanups: Array<() => void>,
): void {
  const cards = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-roster-card]"));
  if (cards.length === 0) return;

  if (!enableDesktopMotion) {
    bindMobileLeadershipEntrance(group, cards);
    return;
  }

  const rules = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-roster-rule]"));
  const frames = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-roster-frame]"));
  const mediaEls = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-roster-media]"));
  const copies = Array.from(group.querySelectorAll<HTMLElement>("[data-motion-roster-copy]"));

  bindDesktopLeadershipEntrance(group, rules, frames, mediaEls, copies);
  bindLeadershipParallax(group, cards, mediaEls, cleanups);
}

function bindScaleDraw(el: HTMLElement, targetScale = 1): void {
  gsap.fromTo(
    el,
    { scaleX: 0 },
    {
      scaleX: targetScale,
      duration: 0.85,
      ease: "power3.out",
      transformOrigin: "left center",
      force3D: true,
      scrollTrigger: {
        trigger: el,
        start: "top 90%",
        once: true,
      },
    },
  );
}

const INTERACTIVE_CTA_SELECTOR =
  'a[href], button:not(:disabled), [role="button"]:not([aria-disabled="true"])';

function initMagneticCtas(): () => void {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || isTouchOnlyDevice()) return () => {};

  const cleanups: Array<() => void> = [];
  const targets = document.querySelectorAll<HTMLElement>('[data-motion="magnetic-cta"]');

  targets.forEach((el) => {
    if (el.closest("#mobile-nav-container")) return;
    if (!el.matches(INTERACTIVE_CTA_SELECTOR)) return;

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

function initContextualCursor(): () => void {
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!canHover || isTouchOnlyDevice()) return () => {};

  const targets = document.querySelectorAll<HTMLElement>(
    'a[href][data-cursor], button:not(:disabled)[data-cursor], [role="button"]:not([aria-disabled="true"])[data-cursor]',
  );
  if (targets.length === 0) return () => {};

  const cursorEl = document.createElement("div");
  cursorEl.className = "editorial-cursor";
  cursorEl.setAttribute("aria-hidden", "true");
  document.body.appendChild(cursorEl);

  const xTo = gsap.quickTo(cursorEl, "x", {
    duration: 0.22,
    ease: "power3.out",
  });
  const yTo = gsap.quickTo(cursorEl, "y", {
    duration: 0.22,
    ease: "power3.out",
  });

  let isVisible = false;

  const hideCursor = () => {
    if (!isVisible) return;
    isVisible = false;
    gsap.to(cursorEl, {
      opacity: 0,
      scale: 0.8,
      duration: 0.16,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const onMove = (e: MouseEvent) => {
    const targetEl = e.target instanceof Element ? e.target : null;
    if (
      !targetEl ||
      targetEl.closest("#mobile-nav-container") ||
      targetEl.closest("input, textarea, select")
    ) {
      hideCursor();
      return;
    }

    const interactiveTarget = targetEl.closest<HTMLElement>(INTERACTIVE_CTA_SELECTOR);
    if (!interactiveTarget) {
      hideCursor();
      return;
    }

    const cursorTarget = targetEl.closest<HTMLElement>("[data-cursor]");
    if (!cursorTarget || cursorTarget !== interactiveTarget) {
      hideCursor();
      return;
    }

    const label = interactiveTarget.dataset.cursor?.trim();
    if (!label) {
      hideCursor();
      return;
    }

    if (cursorEl.textContent !== label) {
      cursorEl.textContent = label;
    }

    xTo(e.clientX + 16);
    yTo(e.clientY + 16);

    if (!isVisible) {
      isVisible = true;
      gsap.to(cursorEl, {
        opacity: 1,
        scale: 1,
        duration: 0.2,
        ease: "power3.out",
        overwrite: "auto",
      });
    }
  };

  document.addEventListener("mousemove", onMove, { passive: true });
  document.addEventListener("mouseleave", hideCursor, { passive: true });

  return () => {
    document.removeEventListener("mousemove", onMove);
    document.removeEventListener("mouseleave", hideCursor);
    cursorEl.remove();
  };
}

function bindDesktopLenis(): () => void {
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 0.95,
    gestureOrientation: "vertical",
    smoothWheel: true,
    syncTouch: false,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);
  const onTick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(onTick);
  gsap.ticker.lagSmoothing(0);

  const onAnchorClick = (e: MouseEvent) => {
    const targetNode = e.target as HTMLElement | null;
    const link = targetNode?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;
    const section = document.querySelector<HTMLElement>(hash);
    if (!section) return;
    e.preventDefault();
    lenis.scrollTo(section, { offset: -96, duration: 1.0 });
  };

  document.addEventListener("click", onAnchorClick);
  activeLenis = lenis;
  (window as Window & { __lenisActive?: boolean }).__lenisActive = true;

  return () => {
    document.removeEventListener("click", onAnchorClick);
    gsap.ticker.remove(onTick);
    lenis.destroy();
    activeLenis = null;
    (window as Window & { __lenisActive?: boolean }).__lenisActive = false;
  };
}

function registerMotionInDomOrder(enableDesktopPins: boolean, cleanups: Array<() => void>): void {
  const nodes = document.querySelectorAll<HTMLElement>("[data-motion]");
  nodes.forEach((el) => {
    const kind = el.dataset.motion;
    switch (kind) {
      case "hero-exit":
        if (enableDesktopPins) bindHeroExitParallax(el);
        break;
      case "about-hero-story":
        if (enableDesktopPins) bindAboutHeroStory(el);
        break;
      case "pinned-split":
        if (enableDesktopPins) bindPinnedSplit(el);
        break;
      case "arch-chronicle":
        if (enableDesktopPins) bindArchChronicle(el, cleanups);
        break;
      case "film-roll-intro":
        if (enableDesktopPins) {
          bindFilmRollIntro(el);
        } else if (!supportsCssViewTimeline()) {
          el.querySelectorAll<HTMLElement>("[data-motion-roll-item]").forEach((item) =>
            bindMobileScrubbedText(item),
          );
        }
        break;
      case "program-aperture-track":
        if (enableDesktopPins) bindProgramAperture(el, cleanups);
        break;
      case "vertical-hairline":
        bindVerticalHairline(el);
        break;
      case "curtain-stage":
      case "image-parallax":
        if (enableDesktopPins) bindCurtainStage(el);
        break;
      case "hairline-draw":
      case "spine-draw":
        bindScaleDraw(el, 1);
        break;
      case "bar-fill":
        bindScaleDraw(el, Number.parseFloat(el.dataset.fill ?? "0.96") || 0.96);
        break;
      case "split-headline":
        bindSplitHeadline(el, !enableDesktopPins);
        break;
      case "text-rise":
        bindTextRise(el, !enableDesktopPins);
        break;
      case "count-up":
        bindCountUp(el);
        break;
      case "chapter-group":
        bindChapterGroup(el);
        break;
      case "leadership-roster":
        bindLeadershipRoster(el, enableDesktopPins, cleanups);
        break;
      case "catalog-editorial":
        bindCatalogEditorial(el, enableDesktopPins, cleanups);
        break;
      case "masked-track-reveal":
        bindMaskedTrackReveal(el, cleanups);
        break;
      default:
        break;
    }
  });
}

export function initGsapMotion(): void {
  if (initialized) return;
  initialized = true;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const start = () => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      if (isTouchOnlyDevice()) return;
      return bindDesktopLenis();
    });

    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const canPinDesktop = !isTouchOnlyDevice();
      const motionCleanups: Array<() => void> = [];
      registerMotionInDomOrder(canPinDesktop, motionCleanups);
      const cleanupMagnetic = initMagneticCtas();
      const cleanupCursor = initContextualCursor();

      return () => {
        motionCleanups.forEach((fn) => fn());
        cleanupCursor();
        cleanupMagnetic();
      };
    });

    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      const motionCleanups: Array<() => void> = [];
      registerMotionInDomOrder(false, motionCleanups);
      bindMobileReadingFocusFallbacks();
      return () => {
        motionCleanups.forEach((fn) => fn());
      };
    });

    ScrollTrigger.refresh();
  };

  if (document.fonts?.ready) {
    void document.fonts.ready.then(start, start);
  } else {
    start();
  }
}
