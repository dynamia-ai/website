'use client';

import type {ReactNode, TouchEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faChevronLeft,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import type {YearbookBannerCopy} from '@/data/communityYearbookBanner';
import {getCommunityYearbookBanner} from '@/data/communityYearbookBanner';
import styles from './CommunityHeroCarousel.module.css';

const SLIDE_MS = 4000;

interface CommunityHeroCarouselProps {
  locale: string;
  className: string;
  children: ReactNode;
}

export default function CommunityHeroCarousel({
  locale,
  className,
  children,
}: CommunityHeroCarouselProps) {
  const banner = getCommunityYearbookBanner(locale);
  if (!banner) return <section className={className}>{children}</section>;

  return (
    <RotatingHero
      key={banner.href}
      className={className}
      banner={banner}
      zh={locale === 'zh'}
    >
      {children}
    </RotatingHero>
  );
}

interface RotatingHeroProps {
  className: string;
  banner: YearbookBannerCopy;
  zh: boolean;
  children: ReactNode;
}

function RotatingHero({className, banner, zh, children}: RotatingHeroProps) {
  const art = useRef<HTMLImageElement | null>(null);
  const touch = useRef<{clientX: number; clientY: number} | null>(null);
  const [failed, setFailed] = useState(false);
  const [yearbook, setYearbook] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const flip = () => setYearbook((current) => !current);

  useEffect(() => {
    if (art.current && art.current.complete && !art.current.naturalWidth) {
      setFailed(true);
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(motion.matches);
    update();
    motion.addEventListener('change', update);
    return () => motion.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (failed || reducedMotion || hovered || focused) return;
    const timer = window.setTimeout(flip, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [failed, reducedMotion, hovered, focused, yearbook]);

  if (failed) return <section className={className}>{children}</section>;

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = Math.abs(end.clientX - start.clientX);
    const dy = Math.abs(end.clientY - start.clientY);
    if (dx > 42 && dx > dy * 1.35) flip();
  }

  return (
    <section
      className={styles.carousel}
      aria-label="HAMi Community"
      onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}
      onTouchStart={(event) => {
        if (event.touches.length === 1) {
          touch.current = {
            clientX: event.touches[0].clientX,
            clientY: event.touches[0].clientY,
          };
        } else {
          touch.current = null;
        }
      }}
      onTouchEnd={onTouchEnd}
    >
      <div className={styles.banner} inert={!yearbook}>
        <div className={styles.inner}>
          <div className={styles.copy}>
            <div className={styles.eyebrow}>{banner.eyebrow}</div>
            <h2 lang={zh ? 'zh' : 'en'}>
              <span>{banner.title}</span> {banner.name}
            </h2>
            <p lang={zh ? 'zh' : 'en'}>{banner.description}</p>
            <div className={styles.links}>
              <a href={banner.href} target="_blank" rel="noopener noreferrer">
                {banner.cta} <FontAwesomeIcon icon={faArrowRight} />
              </a>
              <a href={`${banner.href}#wrapped`} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} />
                {banner.wrapped} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
          </div>
          <img
            ref={art}
            className={styles.art}
            src={banner.image}
            alt=""
            width={1302}
            height={1300}
            onError={() => setFailed(true)}
          />
        </div>
      </div>

      <div className={`${className} ${styles.communitySlide}`} inert={yearbook}>
        {children}
      </div>

      <div
        className={`${styles.controls} ${yearbook ? '' : styles.controlsCommunity}`}
        onKeyDown={(event) => {
          if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            flip();
          }
        }}
      >
        <button type="button" aria-label={zh ? '上一页' : 'Previous page'} onClick={flip}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        {[banner.name, zh ? 'HAMi 社区' : 'Community'].map((label, index) => (
          <button
            key={label}
            type="button"
            className={styles.indicator}
            aria-label={label}
            aria-current={yearbook === (index === 0)}
            onClick={() => setYearbook(index === 0)}
          />
        ))}
        <button type="button" aria-label={zh ? '下一页' : 'Next page'} onClick={flip}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </section>
  );
}
