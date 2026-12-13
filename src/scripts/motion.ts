/**
 * GSAP motion. Everything runs inside a prefers-reduced-motion: no-preference media query, so
 * visitors who ask for less motion get the finished page (global.css only hides [data-hero] and
 * [data-reveal] under the same query).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const ease = 'expo.out';

  // Hero intro: headline words rise out of their masks, then the rest fades up while the ring draws.
  const ringStrokes = gsap.utils.toArray<SVGElement>('[data-hero-ring] [pathLength]');
  gsap.set(ringStrokes, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap
    .timeline({ defaults: { ease } })
    .from('[data-hero-light]', { opacity: 0, scale: 0.8, duration: 1.6 }, 0)
    .from('[data-hero-line]', { yPercent: 110, duration: 1.1, stagger: 0.08 }, 0.1)
    .fromTo(
      '[data-hero]',
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
      0.35,
    )
    .to(
      ringStrokes,
      { strokeDashoffset: 0, duration: 1.6, stagger: 0.05, ease: 'power2.inOut' },
      0.2,
    )
    .from('[data-hero-word]', { opacity: 0, x: 60, duration: 1.8 }, 0.3);

  // The ring and the outline word drift at different speeds as the hero scrolls away.
  gsap.to('[data-hero-ring]', {
    yPercent: -12,
    ease: 'none',
    scrollTrigger: {
      trigger: '[data-hero-ring]',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });
  gsap.to('[data-hero-word]', {
    xPercent: -8,
    ease: 'none',
    scrollTrigger: {
      trigger: '[data-hero-word]',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  });

  // Section reveals, batched so items entering together stagger.
  gsap.set('[data-reveal]', { opacity: 0, y: 32 });
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 1, ease, stagger: 0.08 }),
  });

  // Sport and poster emblems draw their lines in when they enter.
  gsap.utils.toArray<SVGSVGElement>('[data-art]').forEach((svg) => {
    const strokes = svg.querySelectorAll('[pathLength]');
    gsap.set(strokes, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.to(strokes, {
      strokeDashoffset: 0,
      duration: 1.4,
      stagger: 0.06,
      ease: 'power2.inOut',
      scrollTrigger: { trigger: svg, start: 'top 85%', once: true },
    });
  });

  // Numbers in About count up from zero (2014 counts from 1990 so it reads as a year).
  gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    const from = target > 1900 ? 1990 : 0;
    const counter = { v: from };
    el.textContent = String(from);
    gsap.to(counter, {
      v: target,
      duration: 1.6,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        el.textContent = String(Math.round(counter.v));
      },
    });
  });
});
