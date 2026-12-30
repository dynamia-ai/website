'use client';

import type {ReactNode, TouchEvent} from 'react';
import {useEffect, useRef, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';
import {faGithub} from '@fortawesome/free-brands-svg-icons';
import {
  faArrowRight,
  faArrowUpRightFromSquare,
  faChevronLeft,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons';
import {COMMUNITY_YEARBOOK_BANNER} from '@/data/communityYearbookBanner';
import styles from './CommunityHeroCarousel.module.css';

interface CommunityHeroCarouselProps {
  className: string;
  children: ReactNode;
}

export default function CommunityHeroCarousel({
  className,
  children,
}: CommunityHeroCarouselProps) {
  if (!COMMUNITY_YEARBOOK_BANNER.enabled) {
    return <section className={className}>{children}</section>;
  }

  return <RotatingHero className={className}>{children}</RotatingHero>;
}

function RotatingHero({className, children}: CommunityHeroCarouselProps) {
  const locale = useLocale();
  const t = useTranslations('sitePages.community.yearbookBanner');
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
    const timer = window.setTimeout(flip, COMMUNITY_YEARBOOK_BANNER.slideMs);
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

  const href = t('href');
  const bannerName = t('name');

  return (
    <section
      className={styles.carousel}
      aria-label={t('carouselLabel')}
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
            <div className={styles.eyebrow}>{t('eyebrow')}</div>
            <h2 lang={locale}>
              <span>{t('title')}</span> {bannerName}
            </h2>
            <p lang={locale}>{t('description')}</p>
            <div className={styles.links}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {t('cta')} <FontAwesomeIcon icon={faArrowRight} />
              </a>
              <a href={`${href}#wrapped`} target="_blank" rel="noopener noreferrer">
                <FontAwesomeIcon icon={faGithub} />
                {t('wrapped')} <FontAwesomeIcon icon={faArrowUpRightFromSquare} />
              </a>
            </div>
          </div>
          <img
            ref={art}
            className={styles.art}
            src={COMMUNITY_YEARBOOK_BANNER.image}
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
        <button type="button" aria-label={t('previousSlide')} onClick={flip}>
          <FontAwesomeIcon icon={faChevronLeft} />
        </button>
        {[bannerName, t('communitySlide')].map((label, index) => (
          <button
            key={label}
            type="button"
            className={styles.indicator}
            aria-label={label}
            aria-current={yearbook === (index === 0)}
            onClick={() => setYearbook(index === 0)}
          />
        ))}
        <button type="button" aria-label={t('nextSlide')} onClick={flip}>
          <FontAwesomeIcon icon={faChevronRight} />
        </button>
      </div>
    </section>
  );
}
