import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { CustomEase } from 'gsap/CustomEase';
import { createDesktopLenis, isTouchCapable } from './DesktopLenis';

gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase);
ScrollTrigger.config({ ignoreMobileResize: true, limitCallbacks: true });
CustomEase.create('verticalEase', '0.4, 0, 0.2, 1');
CustomEase.create('blurEase', '0.65, 0, 0.35, 1');
CustomEase.create('softReveal', '0.5, 0, 0, 1');
CustomEase.create('smoothBlur', '0.25, 0.1, 0.25, 1');

export function initGsapMotion(): () => void {
  const isTouchDevice = isTouchCapable();

  const mm = gsap.matchMedia();

  // 0. Desktop-Only Lenis Smooth Scroll Synced to GSAP Ticker & ScrollTrigger
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const { lenis, destroy } = createDesktopLenis(false);
    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(500, 33);

    return () => {
      gsap.ticker.remove(onTick);
      destroy();
    };
  });

  // 1. Desktop Pinned 2-Column Signature Builds Deck (Must register FIRST for accurate pinSpacing below)
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const section = document.querySelector<HTMLElement>('[data-motion="showcase-section"]');
    const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-motion="stack-card"]'));
    const indexEl = document.querySelector<HTMLElement>('[data-motion-index]');
    const progressEl = document.querySelector<HTMLElement>('[data-motion-progress]');

    if (!section || cards.length < 2) return;

    cards.forEach((card, i) => {
      if (i === 0) {
        gsap.set(card, {
          yPercent: 0,
          y: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          zIndex: 10,
          force3D: true,
          transformOrigin: '50% 0%',
        });
      } else {
        gsap.set(card, {
          yPercent: 104,
          y: 0,
          scale: 0.96,
          rotateX: 6,
          opacity: 0,
          zIndex: 10 + i,
          force3D: true,
          transformOrigin: '50% 100%',
        });
      }
    });

    const totalTransitions = cards.length - 1;

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${Math.max(1400, totalTransitions * 760)}`,
        pin: true,
        scrub: 0.85,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        refreshPriority: 10,
        onUpdate: (self) => {
          const activeIdx = Math.min(
            cards.length - 1,
            Math.round(self.progress * totalTransitions)
          );
          if (indexEl) {
            indexEl.textContent = String(activeIdx + 1).padStart(2, '0');
          }
          if (progressEl) {
            const scaleVal = (1 / cards.length) + self.progress * (1 - 1 / cards.length);
            gsap.set(progressEl, { scaleX: scaleVal, force3D: true });
          }
        },
      },
    });

    for (let i = 0; i < totalTransitions; i++) {
      const label = `step-${i + 1}`;
      tl.addLabel(label);

      for (let j = 0; j <= i; j++) {
        const depth = i + 1 - j;
        tl.to(
          cards[j],
          {
            scale: Math.max(0.9, 1 - depth * 0.04),
            y: -depth * 14,
            opacity: Math.max(0.22, 1 - depth * 0.38),
            duration: 1,
            ease: 'power2.inOut',
            force3D: true,
          },
          label
        );
      }

      tl.to(
        cards[i + 1],
        {
          yPercent: 0,
          scale: 1,
          rotateX: 0,
          opacity: 1,
          duration: 1,
          ease: 'power2.out',
          force3D: true,
        },
        label
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
      cards.forEach((card) => gsap.set(card, { clearProps: 'all' }));
    };
  });

  // 2. Production Formats Center-Out Stagger Reveal (Registered AFTER Showcase pin with lower refreshPriority)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const formatsGrid = document.querySelector<HTMLElement>('[data-motion="formats-grid"]');
    const formatItems = Array.from(document.querySelectorAll<HTMLElement>('[data-motion="formats-item"]'));

    if (!formatsGrid || formatItems.length === 0) return;

    formatItems.forEach((item) => item.classList.add('is-gsap-animating'));
    gsap.set(formatItems, { scale: 0, opacity: 0, force3D: true });

    const formatTween = gsap.to(formatItems, {
      scale: 1,
      opacity: 1,
      duration: 0.4,
      stagger: { amount: 0.6, from: 'center' },
      ease: 'back.out(1.7)',
      force3D: true,
      paused: true,
      clearProps: 'transform,opacity',
      onComplete: () => {
        formatItems.forEach((item) => item.classList.remove('is-gsap-animating'));
      },
    });

    const trigger = ScrollTrigger.create({
      trigger: formatsGrid,
      start: 'top center',
      once: true,
      refreshPriority: 1,
      onEnter: () => formatTween.play(),
    });

    return () => {
      trigger.kill();
      formatTween.kill();
      formatItems.forEach((item) => {
        item.classList.remove('is-gsap-animating');
        gsap.set(item, { clearProps: 'transform,opacity' });
      });
    };
  });

  // 3. Behind the Scenes Crew Differential Scroll Parallax (Non-touch Desktop/Tablet)
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const crewCards = Array.from(document.querySelectorAll<HTMLElement>('[data-motion="crew-card"]'));
    if (crewCards.length === 0) return;

    const mediaTweens: gsap.core.Tween[] = [];

    crewCards.forEach((card) => {
      const media = card.querySelector<HTMLElement>('[data-motion="crew-parallax-media"]');
      if (!media) return;

      mediaTweens.push(
        gsap.fromTo(
          media,
          { yPercent: -18, scale: 1.4 },
          {
            yPercent: 18,
            scale: 1.4,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          }
        )
      );
    });

    return () => {
      mediaTweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      crewCards.forEach((card) => {
        const media = card.querySelector<HTMLElement>('[data-motion="crew-parallax-media"]');
        if (media) gsap.set(media, { clearProps: 'transform' });
      });
    };
  });

  // 4. Behind the Scenes Crew Counter-Depth Text Parallax (Desktop >= 1024px split layout)
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const crewCards = Array.from(document.querySelectorAll<HTMLElement>('[data-motion="crew-card"]'));
    if (crewCards.length === 0) return;

    const textTweens: gsap.core.Tween[] = [];

    crewCards.forEach((card) => {
      const text = card.querySelector<HTMLElement>('[data-motion="crew-parallax-text"]');
      if (!text) return;

      textTweens.push(
        gsap.fromTo(
          text,
          { y: 56 },
          {
            y: -56,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: card,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          }
        )
      );
    });

    return () => {
      textTweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      crewCards.forEach((card) => {
        const text = card.querySelector<HTMLElement>('[data-motion="crew-parallax-text"]');
        if (text) gsap.set(text, { clearProps: 'transform' });
      });
    };
  });

  // 5. Two Studio Advantages SplitText Random-Char Reveal (Below-the-fold, Viewport Center)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const advantageCards = Array.from(
      document.querySelectorAll<HTMLElement>('[data-motion="advantage-card"]')
    );
    const allQuotes = Array.from(
      document.querySelectorAll<HTMLElement>('[data-motion="advantage-quote"]')
    );
    if (advantageCards.length === 0 || allQuotes.length === 0) return;

    let isReverted = false;
    const triggers: ScrollTrigger[] = [];
    const splits: SplitText[] = [];
    const tweens: gsap.core.Tween[] = [];

    advantageCards.forEach((cardEl) => {
      const quotes = Array.from(
        cardEl.querySelectorAll<HTMLElement>('[data-motion="advantage-quote"]')
      );
      if (quotes.length === 0) return;

      const trigger = ScrollTrigger.create({
        trigger: cardEl,
        start: 'top center',
        once: true,
        refreshPriority: 1,
        onEnter: () => {
          document.fonts.ready.then(() => {
            if (isReverted) return;

            quotes.forEach((quoteEl) => {
              gsap.set(quoteEl, { opacity: 1 });
              const split = SplitText.create(quoteEl, {
                type: 'chars, words',
                aria: 'none',
              });
              splits.push(split);

              const tween = gsap.from(split.chars, {
                duration: .25,
                opacity: 0,
                ease: 'power1.inOut',
                stagger: { from: 'random', amount: 1.2 },
                onComplete: () => {
                  quoteEl.setAttribute('data-motion-done', 'true');
                  split.revert();
                  gsap.set(quoteEl, { clearProps: 'opacity' });
                },
              });
              tweens.push(tween);
            });
          });
        },
      });
      triggers.push(trigger);
    });

    return () => {
      isReverted = true;
      triggers.forEach((trigger) => trigger.kill());
      tweens.forEach((tween) => tween.kill());
      splits.forEach((split) => split.revert());
      allQuotes.forEach((quoteEl) => {
        quoteEl.removeAttribute('data-motion-done');
        gsap.set(quoteEl, { clearProps: 'opacity' });
      });
    };
  });

  // 6. Desktop-Only Closing CTA Band Scroll-Expand Box (Small Container -> Full Size)
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    const ctaTrigger = document.querySelector<HTMLElement>('[data-motion="closing-cta-trigger"]');
    const ctaBox = document.querySelector<HTMLElement>('[data-motion="closing-cta-box"]');

    if (!ctaTrigger || !ctaBox) return;

    if (isTouchDevice) {
      ctaBox.setAttribute('data-motion-done', 'true');
      return () => {
        ctaBox.removeAttribute('data-motion-done');
      };
    }

    const ctaTween = gsap.fromTo(
      ctaBox,
      {
        scale: 0.35,
        opacity: 0.4,
        transformOrigin: '50% 50%',
        force3D: true,
      },
      {
        scale: 1,
        opacity: 1,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: ctaTrigger,
          start: 'top 92%',
          end: 'center 75%',
          scrub: 0.45,
          invalidateOnRefresh: true,
          refreshPriority: 0,
        },
      }
    );

    return () => {
      ctaTween.scrollTrigger?.kill();
      ctaTween.kill();
      gsap.set(ctaBox, { clearProps: 'transform,opacity,transformOrigin' });
    };
  });

  // 7. Portfolio Case Study Grid: Lenis Smooth Scroll Cinematic Experience + Media Scrub Parallax
  const mountPortfolioCinematic = (useDesktopScrub: boolean) => {
    const portfolioCards = Array.from(
      document.querySelectorAll<HTMLElement>('[data-motion="portfolio-card"]')
    );
    if (portfolioCards.length === 0) return;

    const activeTweens: gsap.core.Tween[] = [];
    const blurLg = isTouchDevice ? 'none' : 'blur(8px)';
    const blurSm = isTouchDevice ? 'none' : 'blur(5px)';
    const blurZero = isTouchDevice ? 'none' : 'blur(0px)';

    const pushRevealTween = (
      target: gsap.TweenTarget,
      trigger: HTMLElement,
      fromVars: gsap.TweenVars,
      toVars: gsap.TweenVars,
      start: string,
      end: string,
      scrubVal: number | false
    ) => {
      if (trigger.getBoundingClientRect().top < window.innerHeight * 1.02) return;
      activeTweens.push(
        gsap.fromTo(target, fromVars, {
          ...toVars,
          force3D: true,
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub: scrubVal,
            once: scrubVal === false,
            invalidateOnRefresh: true,
            refreshPriority: 0,
          },
        })
      );
    };

    const bindCardMedia = (card: HTMLElement) => {
      const mediaFrame = card.querySelector<HTMLElement>('[data-motion="portfolio-media-frame"]');
      const media = card.querySelector<HTMLElement>('[data-motion="portfolio-media"]');
      const scrim = card.querySelector<HTMLElement>('[data-motion="portfolio-scrim"]');
      const overlay = card.querySelector<HTMLElement>('[data-motion="portfolio-overlay"]');
      const overlayCaption = card.querySelector<HTMLElement>('[data-motion="portfolio-overlay-caption"]');
      const overlayContent = card.querySelector<HTMLElement>('[data-motion="portfolio-overlay-content"]');

      if (useDesktopScrub && media) {
        activeTweens.push(
          gsap.fromTo(
            media,
            { yPercent: -10, scale: 1.22 },
            {
              yPercent: 10,
              scale: 1.22,
              ease: 'none',
              force3D: true,
              scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: 1.05, invalidateOnRefresh: true, refreshPriority: 0 },
            }
          )
        );
      }

      if (mediaFrame) {
        pushRevealTween(mediaFrame, mediaFrame, { clipPath: 'inset(22% 4% 0% 4%)', scale: 0.92 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, duration: 1.25, ease: 'power2.out' }, 'top 95%', 'top 22%', useDesktopScrub ? 1.45 : false);
      }
      if (scrim && mediaFrame) {
        pushRevealTween(scrim, mediaFrame, { backgroundColor: 'rgba(7, 8, 12, 0.55)' }, { backgroundColor: 'rgba(7, 8, 12, 0.08)', duration: 1.25, ease: 'power3.inOut' }, 'top 95%', 'top 22%', useDesktopScrub ? 1.45 : false);
      }
      if (overlay) {
        pushRevealTween(overlay, overlay, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.05, ease: 'power2.out' }, 'top 92%', 'top 42%', useDesktopScrub ? 1.4 : false);
      }
      if (overlayCaption && overlay) {
        pushRevealTween(overlayCaption, overlay, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, ease: 'power2.out' }, 'top 90%', 'top 40%', useDesktopScrub ? 1.4 : false);
      }
      if (overlayContent && overlay) {
        pushRevealTween(overlayContent, overlay, { y: 16, scale: 1.08, filter: blurLg, opacity: 0 }, { y: 0, scale: 1, filter: blurZero, opacity: 1, duration: 1.05, ease: 'power2.out' }, 'top 90%', 'top 38%', useDesktopScrub ? 1.4 : false);
      }
    };

    const bodyRevealSpecs: Array<[string, gsap.TweenVars, gsap.TweenVars, string, string, number]> = [
      ['[data-motion="portfolio-title"]', { y: 34, scale: 1.04, opacity: 0, filter: blurLg }, { y: 0, scale: 1, opacity: 1, filter: blurZero, duration: 1.15, ease: 'power2.out' }, 'top 94%', 'top 42%', 1.35],
      ['[data-motion="portfolio-meta"]', { y: 20, opacity: 0, filter: blurSm }, { y: 0, opacity: 1, filter: blurZero, duration: 0.95, ease: 'softReveal' }, 'top 94%', 'top 46%', 1.35],
      ['[data-motion="portfolio-divider"]', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 1.1, ease: 'power2.out' }, 'top 94%', 'top 46%', 1.35],
      ['[data-motion="portfolio-story"]', { y: 18, opacity: 0, filter: blurSm }, { y: 0, opacity: 1, filter: blurZero, duration: 1.1, ease: 'power2.out' }, 'top 93%', 'top 44%', 1.4],
      ['[data-motion="portfolio-footer"]', { y: 18, opacity: 0, filter: blurSm }, { y: 0, opacity: 1, filter: blurZero, duration: 0.95, ease: 'softReveal' }, 'top 96%', 'top 56%', 1.3],
    ];

    const bindCardBody = (card: HTMLElement) => {
      for (const [selector, fromVars, toVars, start, end, scrubFactor] of bodyRevealSpecs) {
        const el = card.querySelector<HTMLElement>(selector);
        if (el) pushRevealTween(el, el, fromVars, toVars, start, end, useDesktopScrub ? scrubFactor : false);
      }

      const scopeList = card.querySelector<HTMLElement>('[data-motion="portfolio-scope"]');
      const scopeItems = Array.from(card.querySelectorAll<HTMLElement>('[data-motion="portfolio-scope-item"]'));
      if (scopeItems.length > 0 && scopeList) {
        pushRevealTween(
          scopeItems,
          scopeList,
          { y: 22, scale: 0.95, opacity: 0, clipPath: 'inset(100% 0 0 0)', filter: blurSm },
          { y: 0, scale: 1, opacity: 1, clipPath: 'inset(0% 0 0 0)', filter: blurZero, duration: 1.05, stagger: 0.12, ease: 'smoothBlur' },
          'top 93%',
          'top 42%',
          useDesktopScrub ? 1.35 : false
        );
      }
    };

    const clearAllCardMotion = () => {
      while (activeTweens.length > 0) {
        const tween = activeTweens.pop();
        if (!tween) continue;
        tween.scrollTrigger?.kill();
        tween.kill();
      }
      portfolioCards.forEach((card) => {
        card
          .querySelectorAll<HTMLElement>('[data-motion]')
          .forEach((el) => gsap.set(el, { clearProps: 'transform,opacity,clipPath,filter,backgroundColor' }));
      });
    };

    const bindVisibleCards = () => {
      portfolioCards.forEach((card) => {
        if (card.classList.contains('hidden')) return;
        card.setAttribute('data-reveal', 'visible');
        bindCardMedia(card);
        bindCardBody(card);
      });
    };

    bindVisibleCards();

    const onFiltered = () => {
      clearAllCardMotion();
      requestAnimationFrame(() => {
        bindVisibleCards();
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener('portfolio:filtered', onFiltered);

    return () => {
      window.removeEventListener('portfolio:filtered', onFiltered);
      clearAllCardMotion();
    };
  };

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () =>
    mountPortfolioCinematic(!isTouchDevice)
  );
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () =>
    mountPortfolioCinematic(false)
  );

  // 8. Closing CTA SplitText Masked Line/Char Kinetic Wipe (Scroll Enter + Pointerdown Replay)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const ctaTitles = Array.from(
      document.querySelectorAll<HTMLElement>('[data-motion="cta-split-title"]')
    );
    if (ctaTitles.length === 0) return;

    let isReverted = false;
    const cleanups: Array<() => void> = [];

    ctaTitles.forEach((ctaTitle) => {
      let split: SplitText | null = null;
      let activeTl: gsap.core.Timeline | null = null;

      const handlePointerDown = () => {
        if (!split || isReverted) return;
        activeTl?.kill();
        activeTl = gsap
          .timeline()
          .to(split.chars, {
            duration: 0.7,
            yPercent: -105,
            ease: 'power2.in',
            force3D: true,
            stagger: { each: 0.025, from: 'end' },
          })
          .fromTo(
            split.chars,
            { yPercent: 105 },
            {
              duration: 0.9,
              yPercent: 0,
              ease: 'power3.out',
              force3D: true,
              stagger: { each: 0.025, from: 'start' },
            }
          );
      };

      const trigger = ScrollTrigger.create({
        trigger: ctaTitle,
        start: 'top 85%',
        once: true,
        refreshPriority: 0,
        onEnter: () => {
          document.fonts.ready.then(() => {
            if (isReverted) return;

            ctaTitle.setAttribute('data-motion-ready', 'true');
            gsap.set(ctaTitle, { opacity: 1 });

            split = SplitText.create(ctaTitle, {
              type: 'chars, lines',
              mask: 'lines',
              aria: 'none',
            });

            activeTl = gsap.timeline().from(split.chars, {
              duration: 0.9,
              yPercent: 105,
              ease: 'power3.out',
              force3D: true,
              stagger: { each: 0.025, from: 'start' },
            });

            ctaTitle.addEventListener('pointerdown', handlePointerDown);
          });
        },
      });

      cleanups.push(() => {
        ctaTitle.removeEventListener('pointerdown', handlePointerDown);
        trigger.kill();
        activeTl?.kill();
        split?.revert();
        ctaTitle.removeAttribute('data-motion-ready');
        gsap.set(ctaTitle, { clearProps: 'opacity' });
      });
    });

    return () => {
      isReverted = true;
      cleanups.forEach((cleanup) => cleanup());
    };
  });

  // 9. Desktop-Only Index & About Scroll Parallax (Hero Half-Bleed + Metrics + About Layers, Zero Component Edits)
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const tweens: gsap.core.Tween[] = [];
    const restoredImgs: HTMLImageElement[] = [];

    // 9A. Shared 60% Half-Bleed Hero Parallax (HomeHero & Editorial About Hero)
    const heroSection = document.querySelector<HTMLElement>('main > section:first-of-type');
    const heroMediaWrap = heroSection?.querySelector<HTMLElement>('.lg\\:w-3\\/5');
    const heroMediaImg = heroMediaWrap?.querySelector<HTMLImageElement>('img') ?? null;
    const heroCopyCol =
      heroSection?.querySelector<HTMLElement>('h1')?.closest<HTMLElement>('.flex.flex-col') ?? null;

    if (heroSection && heroMediaWrap && heroMediaImg) {
      gsap.set(heroMediaImg, { transitionProperty: 'none' });
      restoredImgs.push(heroMediaImg);

      tweens.push(
        gsap.fromTo(
          heroMediaImg,
          { yPercent: 0, scale: 1.12 },
          {
            yPercent: 22,
            scale: 1.24,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
              refreshPriority: 15,
            },
          }
        )
      );
    }

    if (heroSection && heroMediaWrap && heroCopyCol) {
      tweens.push(
        gsap.fromTo(
          heroCopyCol,
          { y: 0 },
          {
            y: -110,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
              refreshPriority: 15,
            },
          }
        )
      );
    }

    // 9B. Index Proof Metrics Strip Differential Drift
    const heroMetricsInner = document.querySelector<HTMLElement>('#hero-metrics > div');
    if (heroMetricsInner) {
      tweens.push(
        gsap.fromTo(
          heroMetricsInner,
          { y: 48 },
          {
            y: -32,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: '#hero-metrics',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.35,
              invalidateOnRefresh: true,
              refreshPriority: 14,
            },
          }
        )
      );
    }

    // 9C. About Page Growth Timeline, Workflow & Leadership Layered Depth
    const isAboutPage = Boolean(
      heroMediaWrap &&
      document.querySelector('main > section:nth-of-type(2) .lg\\:sticky')
    );

    if (isAboutPage) {
      const timelineSection = document.querySelector<HTMLElement>('main > section:nth-of-type(2)');
      const timelineTrack = timelineSection?.querySelector<HTMLElement>('.lg\\:col-span-7');
      if (timelineSection && timelineTrack) {
        tweens.push(
          gsap.fromTo(
            timelineTrack,
            { y: 64 },
            {
              y: -64,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: timelineSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              },
            }
          )
        );
      }

      const workflowSection = document.querySelector<HTMLElement>('[data-motion="workflow-section"]');
      const workflowGrid = workflowSection?.querySelector<HTMLElement>('.grid');
      if (workflowSection && workflowGrid) {
        tweens.push(
          gsap.fromTo(
            workflowGrid,
            { y: 44 },
            {
              y: -44,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: workflowSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              },
            }
          )
        );
      }

      const leadershipSection = document.querySelector<HTMLElement>('[data-motion="leadership-section"]');
      const leadershipGrid = leadershipSection?.querySelector<HTMLElement>('.grid');
      if (leadershipSection && leadershipGrid) {
        tweens.push(
          gsap.fromTo(
            leadershipGrid,
            { y: 36 },
            {
              y: -36,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: leadershipSection,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.35,
                invalidateOnRefresh: true,
                refreshPriority: 1,
              },
            }
          )
        );
      }
    }

    return () => {
      tweens.forEach((tween) => {
        const target = tween.targets()[0] as HTMLElement | undefined;
        tween.scrollTrigger?.kill();
        tween.kill();
        if (target) gsap.set(target, { clearProps: 'transform' });
      });
      restoredImgs.forEach((img) => gsap.set(img, { clearProps: 'transform,transitionProperty' }));
    };
  });

  // Shared Vertical Clip-Path + BlurEase Reveal Helper (Workflow & Leadership Sections)
  const mountClipRevealSection = (opts: {
    sectionSelector: string;
    headSelector: string;
    mediaSelector: string;
    captionSelector?: string;
    startScale?: number;
    staggerSeconds?: number;
  }) => {
    const section = document.querySelector<HTMLElement>(opts.sectionSelector);
    const head = section?.querySelector<HTMLElement>(opts.headSelector) ?? null;
    const mediaEls = Array.from(section?.querySelectorAll<HTMLElement>(opts.mediaSelector) ?? []);
    const captionEls = opts.captionSelector
      ? Array.from(section?.querySelectorAll<HTMLElement>(opts.captionSelector) ?? [])
      : [];

    if (!section || mediaEls.length === 0) return;

    mediaEls.forEach((el) => el.classList.add('is-gsap-animating'));

    if (head) {
      gsap.set(head, { y: 40, opacity: 0, filter: 'blur(5px)', force3D: true });
    }
    gsap.set(mediaEls, {
      y: 44,
      opacity: 0,
      scale: opts.startScale ?? 1,
      clipPath: 'inset(100% 0 0 0)',
      filter: isTouchDevice ? 'none' : 'blur(4px)',
      force3D: true,
    });
    if (captionEls.length > 0) {
      gsap.set(captionEls, {
        y: 28,
        opacity: 0,
        filter: isTouchDevice ? 'none' : 'blur(4px)',
        force3D: true,
      });
    }

    const clearGroup = (els: HTMLElement[], props: string) => {
      els.forEach((el) => {
        el.setAttribute('data-motion-done', 'true');
        el.classList.remove('is-gsap-animating');
        gsap.set(el, { clearProps: props });
      });
    };

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => {
        if (head) clearGroup([head], 'transform,opacity,filter');
        clearGroup(mediaEls, 'transform,opacity,clipPath,filter');
        if (captionEls.length > 0) clearGroup(captionEls, 'transform,opacity,filter');
      },
    });

    if (head) {
      tl.to(head, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 0.95, ease: 'blurEase', force3D: true }, 0);
    }

    const stagger = opts.staggerSeconds ?? 0.1;
    tl.to(
      mediaEls,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        clipPath: 'inset(0% 0 0 0)',
        filter: isTouchDevice ? 'none' : 'blur(0px)',
        duration: 1.1,
        stagger,
        ease: 'verticalEase',
        force3D: true,
      },
      0.08
    );

    if (captionEls.length > 0) {
      tl.to(
        captionEls,
        {
          y: 0,
          opacity: 1,
          filter: isTouchDevice ? 'none' : 'blur(0px)',
          duration: 0.9,
          stagger,
          ease: 'blurEase',
          force3D: true,
        },
        0.24
      );
    }

    const trigger = ScrollTrigger.create({
      trigger: head ?? section,
      start: 'top center',
      once: true,
      refreshPriority: 0,
      onEnter: () => tl.play(),
    });

    return () => {
      trigger.kill();
      tl.kill();
      [...(head ? [head] : []), ...mediaEls, ...captionEls].forEach((el) => {
        el.removeAttribute('data-motion-done');
        el.classList.remove('is-gsap-animating');
        gsap.set(el, { clearProps: 'all' });
      });
    };
  };

  // 10. Five-Stage Workflow Section
  mm.add('(prefers-reduced-motion: no-preference)', () =>
    mountClipRevealSection({
      sectionSelector: '[data-motion="workflow-section"]',
      headSelector: '[data-motion="workflow-head"]',
      mediaSelector: '[data-motion="workflow-card"]',
      staggerSeconds: 0.1,
    })
  );

  // 11. Leadership Directory Section (Portrait Clip-Path Wipe + Staggered Caption Blur Ease)
  mm.add('(prefers-reduced-motion: no-preference)', () =>
    mountClipRevealSection({
      sectionSelector: '[data-motion="leadership-section"]',
      headSelector: '[data-motion="leadership-head"]',
      mediaSelector: '[data-motion="leadership-media"]',
      captionSelector: '[data-motion="leadership-caption"]',
      startScale: 1.08,
      staggerSeconds: 0.12,
    })
  );

  // 12. Services Detail Panels (All-Tabs Scroll Scrub + Expo/SoftReveal Tab-Switch Choreography)
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const panelsWrap = document.querySelector<HTMLElement>('[data-motion="service-panels"]');
    if (!panelsWrap) return;

    const allPanels = Array.from(panelsWrap.querySelectorAll<HTMLElement>('.service-detail-panel'));
    const activeScrollTweens: gsap.core.Tween[] = [];
    let activeTabTl: gsap.core.Timeline | null = null;
    let tabDelayCall: gsap.core.Tween | null = null;
    let currentAnimatedPanel: HTMLElement | null = null;
    const blurVal = isTouchDevice ? 'none' : 'blur(8px)';

    const clearActiveScrollTweens = () => {
      while (activeScrollTweens.length > 0) {
        const tween = activeScrollTweens.pop();
        if (!tween) continue;
        tween.scrollTrigger?.kill();
        tween.kill();
      }
      if (currentAnimatedPanel) {
        currentAnimatedPanel
          .querySelectorAll<HTMLElement>('[data-motion]')
          .forEach((el) =>
            gsap.set(el, { clearProps: 'transform,opacity,clipPath,filter,backgroundColor' })
          );
      }
    };

    const bindLowerScrollScrub = (panel: HTMLElement) => {
      const scopeItems = Array.from(
        panel.querySelectorAll<HTMLElement>('[data-motion="service-scope-item"]')
      );
      const scopeList = scopeItems[0]?.parentElement ?? null;
      const footer = panel.querySelector<HTMLElement>('[data-motion="service-footer"]');
      const useScrub = !isTouchDevice && window.innerWidth >= 768;

      if (scopeItems.length > 0 && scopeList) {
        const scopeFromVars = {
          y: 42,
          scale: 0.94,
          opacity: 0,
          clipPath: 'inset(100% 0 0 0)',
          filter: isTouchDevice ? 'none' : 'blur(6px)',
        };
        gsap.set(scopeItems, { ...scopeFromVars, force3D: true });
        activeScrollTweens.push(
          gsap.fromTo(scopeItems, scopeFromVars, {
            y: 0,
            scale: 1,
            opacity: 1,
            clipPath: 'inset(0% 0 0 0)',
            filter: isTouchDevice ? 'none' : 'blur(0px)',
            duration: 0.75,
            stagger: 0.12,
            ease: 'smoothBlur',
            force3D: true,
            scrollTrigger: {
              trigger: scopeList,
              start: 'top 88%',
              end: 'top 42%',
              scrub: useScrub ? 0.9 : false,
              once: !useScrub,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          })
        );
      }

      if (footer) {
        activeScrollTweens.push(
          gsap.fromTo(
            footer,
            { y: 32, opacity: 0, filter: isTouchDevice ? 'none' : 'blur(4px)' },
            {
              y: 0,
              opacity: 1,
              filter: isTouchDevice ? 'none' : 'blur(0px)',
              duration: 0.6,
              ease: 'softReveal',
              force3D: true,
              scrollTrigger: {
                trigger: footer,
                start: 'top 94%',
                end: 'top 64%',
                scrub: useScrub ? 0.8 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }
    };

    const bindScrollScrubForPanel = (panel: HTMLElement) => {
      currentAnimatedPanel = panel;
      const mediaFrame = panel.querySelector<HTMLElement>('[data-motion="service-media-frame"]');
      const mediaImg = panel.querySelector<HTMLElement>('[data-motion="service-media-img"]');
      const mediaScrim = panel.querySelector<HTMLElement>('[data-motion="service-media-scrim"]');
      const titleWrap = panel.querySelector<HTMLElement>('[data-motion="service-title-wrap"]');
      const desc = panel.querySelector<HTMLElement>('[data-motion="service-desc"]');
      const useScrub = !isTouchDevice && window.innerWidth >= 768;

      if (mediaFrame) {
        activeScrollTweens.push(
          gsap.fromTo(
            mediaFrame,
            { clipPath: 'inset(24% 4% 0% 4%)', scale: 0.9 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              ease: 'expo.out',
              force3D: true,
              scrollTrigger: {
                trigger: mediaFrame,
                start: 'top 92%',
                end: 'top 25%',
                scrub: useScrub ? 0.9 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }

      if (mediaImg) {
        activeScrollTweens.push(
          gsap.fromTo(
            mediaImg,
            { scale: 1.18 },
            {
              scale: 1,
              ease: 'expo.out',
              force3D: true,
              scrollTrigger: {
                trigger: mediaFrame ?? panel,
                start: 'top 92%',
                end: 'top 25%',
                scrub: useScrub ? 0.9 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }

      if (mediaScrim) {
        activeScrollTweens.push(
          gsap.fromTo(
            mediaScrim,
            { backgroundColor: 'rgba(7, 8, 12, 0.55)' },
            {
              backgroundColor: 'rgba(7, 8, 12, 0.12)',
              ease: 'power3.inOut',
              scrollTrigger: {
                trigger: mediaFrame ?? panel,
                start: 'top 92%',
                end: 'top 25%',
                scrub: useScrub ? 0.9 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }

      if (titleWrap) {
        activeScrollTweens.push(
          gsap.fromTo(
            titleWrap,
            { y: 44, scale: 1.05, opacity: 0, filter: blurVal },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              filter: isTouchDevice ? 'none' : 'blur(0px)',
              duration: 0.75,
              ease: 'expo.out',
              force3D: true,
              scrollTrigger: {
                trigger: titleWrap,
                start: 'top 90%',
                end: 'top 48%',
                scrub: useScrub ? 0.85 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }

      if (desc) {
        activeScrollTweens.push(
          gsap.fromTo(
            desc,
            { y: 36, opacity: 0, filter: isTouchDevice ? 'none' : 'blur(6px)' },
            {
              y: 0,
              opacity: 1,
              filter: isTouchDevice ? 'none' : 'blur(0px)',
              duration: 0.7,
              ease: 'softReveal',
              force3D: true,
              scrollTrigger: {
                trigger: desc,
                start: 'top 90%',
                end: 'top 50%',
                scrub: useScrub ? 0.85 : false,
                once: !useScrub,
                invalidateOnRefresh: true,
                refreshPriority: 0,
              },
            }
          )
        );
      }

      bindLowerScrollScrub(panel);
    };

    const playPanelReveal = (panel: HTMLElement) => {
      activeTabTl?.kill();
      currentAnimatedPanel = panel;

      const mediaFrame = panel.querySelector<HTMLElement>('[data-motion="service-media-frame"]');
      const mediaImg = panel.querySelector<HTMLElement>('[data-motion="service-media-img"]');
      const mediaScrim = panel.querySelector<HTMLElement>('[data-motion="service-media-scrim"]');
      const titleWrap = panel.querySelector<HTMLElement>('[data-motion="service-title-wrap"]');
      const desc = panel.querySelector<HTMLElement>('[data-motion="service-desc"]');
      const scopeItems = Array.from(
        panel.querySelectorAll<HTMLElement>('[data-motion="service-scope-item"]')
      );
      const scopeList = scopeItems[0]?.parentElement ?? null;
      const footer = panel.querySelector<HTMLElement>('[data-motion="service-footer"]');

      const lowerIsOffscreen =
        Boolean(scopeList) && scopeList!.getBoundingClientRect().top > window.innerHeight * 0.82;

      if (mediaFrame) {
        gsap.set(mediaFrame, { clipPath: 'inset(100% 0 0 0)', scale: 0.92, force3D: true });
      }
      if (mediaImg) {
        gsap.set(mediaImg, { scale: 1.18, force3D: true });
      }
      if (mediaScrim) {
        gsap.set(mediaScrim, { backgroundColor: 'rgba(7, 8, 12, 0.65)' });
      }
      if (titleWrap) {
        gsap.set(titleWrap, { y: 30, scale: 1.05, opacity: 0, filter: blurVal, force3D: true });
      }
      if (desc) {
        gsap.set(desc, { y: 24, opacity: 0, filter: blurVal, force3D: true });
      }
      if (!lowerIsOffscreen) {
        if (scopeItems.length > 0) {
          gsap.set(scopeItems, {
            y: 24,
            opacity: 0,
            clipPath: 'inset(100% 0 0 0)',
            filter: isTouchDevice ? 'none' : 'blur(6px)',
            force3D: true,
          });
        }
        if (footer) {
          gsap.set(footer, {
            y: 20,
            opacity: 0,
            filter: isTouchDevice ? 'none' : 'blur(4px)',
            force3D: true,
          });
        }
      } else {
        bindLowerScrollScrub(panel);
      }

      activeTabTl = gsap.timeline({
        onComplete: () => {
          const toClear = lowerIsOffscreen
            ? [mediaFrame, mediaImg, titleWrap, desc]
            : [mediaFrame, mediaImg, titleWrap, desc, footer, ...scopeItems];
          toClear.forEach((el) => {
            if (el) gsap.set(el, { clearProps: 'transform,opacity,clipPath,filter' });
          });
          if (mediaScrim) gsap.set(mediaScrim, { clearProps: 'backgroundColor' });
          ScrollTrigger.refresh();
        },
      });

      if (mediaFrame) {
        activeTabTl.to(
          mediaFrame,
          { clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 0.85, ease: 'expo.out', force3D: true },
          0
        );
      }
      if (mediaImg) {
        activeTabTl.to(mediaImg, { scale: 1, duration: 1.0, ease: 'expo.out', force3D: true }, 0);
      }
      if (mediaScrim) {
        activeTabTl.to(
          mediaScrim,
          { backgroundColor: 'rgba(7, 8, 12, 0.14)', duration: 0.85, ease: 'power3.inOut' },
          0
        );
      }
      if (titleWrap) {
        activeTabTl.to(
          titleWrap,
          {
            y: 0,
            scale: 1,
            opacity: 1,
            filter: isTouchDevice ? 'none' : 'blur(0px)',
            duration: 0.75,
            ease: 'expo.out',
            force3D: true,
          },
          0.12
        );
      }
      if (desc) {
        activeTabTl.to(
          desc,
          {
            y: 0,
            opacity: 1,
            filter: isTouchDevice ? 'none' : 'blur(0px)',
            duration: 0.7,
            ease: 'softReveal',
            force3D: true,
          },
          0.2
        );
      }
      if (!lowerIsOffscreen) {
        if (scopeItems.length > 0) {
          activeTabTl.to(
            scopeItems,
            {
              y: 0,
              opacity: 1,
              clipPath: 'inset(0% 0 0 0)',
              filter: isTouchDevice ? 'none' : 'blur(0px)',
              duration: 0.65,
              stagger: 0.06,
              ease: 'smoothBlur',
              force3D: true,
            },
            0.28
          );
        }
        if (footer) {
          activeTabTl.to(
            footer,
            {
              y: 0,
              opacity: 1,
              filter: isTouchDevice ? 'none' : 'blur(0px)',
              duration: 0.6,
              ease: 'softReveal',
              force3D: true,
            },
            0.4
          );
        }
      }
    };

    const initialActivePanel = allPanels.find((panel) => !panel.hidden) ?? allPanels[0];
    if (initialActivePanel) {
      bindScrollScrubForPanel(initialActivePanel);
    }

    const onTabChange = (event: Event) => {
      const customEvent = event as CustomEvent<{ panel?: HTMLElement }>;
      const panel = customEvent.detail?.panel;
      if (!panel) return;
      customEvent.preventDefault();
      tabDelayCall?.kill();
      clearActiveScrollTweens();

      const panelTopOffset = Math.abs(panelsWrap.getBoundingClientRect().top - 112);
      if (panelTopOffset > 280) {
        // Hide upper elements immediately so there is zero flash while scrollPanelsToTop glides back into view
        const mediaFrame = panel.querySelector<HTMLElement>('[data-motion="service-media-frame"]');
        const titleWrap = panel.querySelector<HTMLElement>('[data-motion="service-title-wrap"]');
        const desc = panel.querySelector<HTMLElement>('[data-motion="service-desc"]');
        if (mediaFrame) gsap.set(mediaFrame, { clipPath: 'inset(100% 0 0 0)', scale: 0.92 });
        if (titleWrap) gsap.set(titleWrap, { opacity: 0, y: 30, filter: blurVal });
        if (desc) gsap.set(desc, { opacity: 0, y: 24, filter: blurVal });
        tabDelayCall = gsap.delayedCall(0.28, () => {
          playPanelReveal(panel);
        });
      } else {
        playPanelReveal(panel);
      }
    };

    window.addEventListener('services:tabchange', onTabChange);

    return () => {
      window.removeEventListener('services:tabchange', onTabChange);
      tabDelayCall?.kill();
      activeTabTl?.kill();
      clearActiveScrollTweens();
      allPanels.forEach((panel) => {
        panel
          .querySelectorAll<HTMLElement>('[data-motion]')
          .forEach((el) => gsap.set(el, { clearProps: 'all' }));
      });
    };
  });

  // 13. Contact Page Form & Channels Scroll Choreography
  mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
    if (isTouchDevice) return;

    const contactSection = document.querySelector<HTMLElement>('[data-motion="contact-section"]');
    const channelsCol = contactSection?.querySelector<HTMLElement>('[data-motion="contact-channels"]');
    if (!contactSection || !channelsCol) return;

    const driftTween = gsap.fromTo(
      channelsCol,
      { y: 36 },
      {
        y: -28,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: contactSection,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.45,
          invalidateOnRefresh: true,
          refreshPriority: 1,
        },
      }
    );

    return () => {
      driftTween.scrollTrigger?.kill();
      driftTween.kill();
      gsap.set(channelsCol, { clearProps: 'transform' });
    };
  });

  const mountContactScrollEffects = (useDesktopScrub: boolean) => {
    const contactSection = document.querySelector<HTMLElement>('[data-motion="contact-section"]');
    if (!contactSection) return;

    const tweens: gsap.core.Tween[] = [];
    const triggers: ScrollTrigger[] = [];
    const blurSm = isTouchDevice ? 'none' : 'blur(4px)';
    const blurZero = isTouchDevice ? 'none' : 'blur(0px)';
    const isBelowFold = (el: HTMLElement) => el.getBoundingClientRect().top > window.innerHeight * 0.94;

    const formHead = contactSection.querySelector<HTMLElement>('[data-motion="contact-form-head"]');
    if (formHead && isBelowFold(formHead)) {
      tweens.push(
        gsap.fromTo(
          formHead,
          { y: 20, opacity: 0, filter: blurSm },
          {
            y: 0,
            opacity: 1,
            filter: blurZero,
            duration: 0.65,
            ease: 'softReveal',
            force3D: true,
            scrollTrigger: {
              trigger: formHead,
              start: 'top 92%',
              once: true,
              fastScrollEnd: true,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
            onComplete: () => gsap.set(formHead, { clearProps: 'transform,opacity,filter' }),
          }
        )
      );
    }

    const belowFoldRows = Array.from(
      contactSection.querySelectorAll<HTMLElement>('[data-motion="contact-form-row"]')
    ).filter(isBelowFold);
    if (belowFoldRows.length > 0) {
      gsap.set(belowFoldRows, { y: 26, opacity: 0, filter: blurSm, force3D: true });
      triggers.push(
        ...ScrollTrigger.batch(belowFoldRows, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            const elements = batch as HTMLElement[];
            tweens.push(
              gsap.to(elements, {
                y: 0,
                opacity: 1,
                filter: blurZero,
                duration: 0.65,
                stagger: 0.06,
                ease: 'softReveal',
                force3D: true,
                onComplete: () => {
                  elements.forEach((el) => gsap.set(el, { clearProps: 'transform,opacity,filter' }));
                },
              })
            );
          },
        })
      );
    }

    const belowFoldCards = Array.from(
      contactSection.querySelectorAll<HTMLElement>('[data-motion="contact-channel-card"]')
    ).filter(isBelowFold);
    if (belowFoldCards.length > 0) {
      belowFoldCards.forEach((card) => card.classList.add('is-gsap-animating'));
      gsap.set(belowFoldCards, {
        y: 28,
        opacity: 0,
        clipPath: 'inset(0 0 18% 0)',
        filter: blurSm,
        force3D: true,
      });
      triggers.push(
        ...ScrollTrigger.batch(belowFoldCards, {
          start: 'top 92%',
          once: true,
          onEnter: (batch) => {
            const elements = batch as HTMLElement[];
            tweens.push(
              gsap.to(elements, {
                y: 0,
                opacity: 1,
                clipPath: 'inset(0 0 0% 0)',
                filter: blurZero,
                duration: 0.7,
                stagger: 0.1,
                ease: 'verticalEase',
                force3D: true,
                onComplete: () => {
                  elements.forEach((el) => {
                    el.classList.remove('is-gsap-animating');
                    gsap.set(el, { clearProps: 'transform,opacity,clipPath,filter' });
                  });
                },
              })
            );
          },
        })
      );
    }

    const mapFigure = contactSection.querySelector<HTMLElement>('[data-motion="contact-map-figure"]');
    const mapFrame = contactSection.querySelector<HTMLElement>('[data-motion="contact-map-frame"]');
    const mapMedia = contactSection.querySelector<HTMLElement>('[data-motion="contact-map-media"]');
    const mapCaption = contactSection.querySelector<HTMLElement>('[data-motion="contact-map-caption"]');

    if (mapFrame && (useDesktopScrub || isBelowFold(mapFrame))) {
      tweens.push(
        gsap.fromTo(
          mapFrame,
          { clipPath: 'inset(20% 4% 0% 4%)', scale: 0.94 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            duration: 0.95,
            ease: 'power2.out',
            force3D: true,
            scrollTrigger: {
              trigger: mapFrame,
              start: 'top 94%',
              end: 'top 38%',
              scrub: useDesktopScrub ? 0.9 : false,
              once: !useDesktopScrub,
              fastScrollEnd: !useDesktopScrub,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
            onComplete: () => {
              if (!useDesktopScrub) gsap.set(mapFrame, { clearProps: 'transform,clipPath' });
            },
          }
        )
      );
    }

    if (useDesktopScrub && mapMedia) {
      tweens.push(
        gsap.fromTo(
          mapMedia,
          { yPercent: -10, scale: 1.22 },
          {
            yPercent: 10,
            scale: 1.22,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: mapFigure ?? mapFrame ?? mapMedia,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.95,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          }
        )
      );
    }

    if (mapCaption && isBelowFold(mapCaption)) {
      tweens.push(
        gsap.fromTo(
          mapCaption,
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'softReveal',
            force3D: true,
            scrollTrigger: {
              trigger: mapCaption,
              start: 'top 95%',
              once: true,
              fastScrollEnd: true,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
            onComplete: () => gsap.set(mapCaption, { clearProps: 'transform,opacity' }),
          }
        )
      );
    }

    return () => {
      triggers.forEach((trigger) => trigger.kill());
      tweens.forEach((tween) => {
        tween.scrollTrigger?.kill();
        tween.kill();
      });
      belowFoldCards.forEach((card) => card.classList.remove('is-gsap-animating'));
      contactSection
        .querySelectorAll<HTMLElement>('[data-motion]')
        .forEach((el) => gsap.set(el, { clearProps: 'transform,opacity,clipPath,filter' }));
    };
  };

  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () =>
    mountContactScrollEffects(!isTouchDevice)
  );
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () =>
    mountContactScrollEffects(false)
  );

  ScrollTrigger.refresh();

  return () => mm.revert();
}
