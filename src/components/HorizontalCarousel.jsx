import React, { useRef, useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, MoveHorizontal } from 'lucide-react';

/**
 * Single-row horizontal carousel with:
 * - Mouse click-and-drag scrolling (with click suppression after drag)
 * - Touch swipe / trackpad horizontal scroll with CSS scroll-snap
 * - Visual Left/Right arrow buttons (RTL & LTR safe)
 * - Interactive draggable progress scrubber bar + clickable dots + counter
 * - Edge gradient fades and keyboard navigation
 */
const HorizontalCarousel = ({
  items,
  renderItem,
  itemClassName = 'w-[86%] sm:w-[46%] lg:w-[32%]',
  ariaLabel,
  lang = 'en',
  accent = 'teal',
  hintText,
  resetKey = '',
}) => {
  const trackRef = useRef(null);
  const scrubberRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const scrubActiveRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [thumbWidthPct, setThumbWidthPct] = useState(35);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(items.length > 1);
  const [hasOverflow, setHasOverflow] = useState(items.length > 1);
  const [isDragging, setIsDragging] = useState(false);
  const [isScrubbing, setIsScrubbing] = useState(false);

  const isRtl = lang === 'ar';

  const updateMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const overflow = maxScroll > 2;
    setHasOverflow(overflow);

    const visibleRatio = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    setThumbWidthPct(Math.max(16, visibleRatio * 100));

    if (!overflow) {
      setProgress(0);
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setActiveIndex(0);
      return;
    }

    const rawLeft = el.scrollLeft;
    // Modern browsers in RTL keep scrollLeft = 0 at the right edge and negative moving left.
    const distFromStart = isRtl
      ? Math.min(maxScroll, Math.max(0, -rawLeft))
      : Math.min(maxScroll, Math.max(0, rawLeft));

    const pct = distFromStart / maxScroll;
    setProgress(pct);

    if (isRtl) {
      setCanScrollRight(distFromStart > 14);
      setCanScrollLeft(distFromStart < maxScroll - 14);
    } else {
      setCanScrollLeft(distFromStart > 14);
      setCanScrollRight(distFromStart < maxScroll - 14);
    }

    const approxIndex = Math.round(pct * (items.length - 1));
    setActiveIndex(Math.min(items.length - 1, Math.max(0, approxIndex)));
  }, [isRtl, items.length]);

  useEffect(() => {
    updateMetrics();
    const el = trackRef.current;
    if (!el) return undefined;

    el.addEventListener('scroll', updateMetrics, { passive: true });
    window.addEventListener('resize', updateMetrics);

    let ro;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(updateMetrics);
      ro.observe(el);
    }

    return () => {
      el.removeEventListener('scroll', updateMetrics);
      window.removeEventListener('resize', updateMetrics);
      if (ro) ro.disconnect();
    };
  }, [updateMetrics]);

  // Reset to start edge smoothly when switching EN <-> AR or active filter changes
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: 0, behavior: 'auto' });
    setCanScrollRight(false);
    const raf = window.requestAnimationFrame(updateMetrics);
    return () => window.cancelAnimationFrame(raf);
  }, [isRtl, resetKey, items.length, updateMetrics]);

  const scrollByVisualDirection = (visualDir) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : Math.round(el.clientWidth * 0.78);
    el.scrollBy({ left: visualDir * step, behavior: 'smooth' });
  };

  const scrollToIndex = (index) => {
    const el = trackRef.current;
    if (!el) return;
    const targetCard = el.children[index];
    if (!targetCard) return;
    const cardRect = targetCard.getBoundingClientRect();
    const trackRect = el.getBoundingClientRect();
    const delta = isRtl ? cardRect.right - trackRect.right : cardRect.left - trackRect.left;
    el.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const jumpToFraction = (clientX) => {
    const el = trackRef.current;
    const scrubber = scrubberRef.current;
    if (!el || !scrubber) return;
    const rect = scrubber.getBoundingClientRect();
    if (rect.width <= 0) return;
    const fracFromStart = isRtl
      ? (rect.right - clientX) / rect.width
      : (clientX - rect.left) / rect.width;
    const clamped = Math.min(1, Math.max(0, fracFromStart));
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = isRtl ? -clamped * maxScroll : clamped * maxScroll;
    el.scrollTo({ left: targetLeft, behavior: 'auto' });
    updateMetrics();
  };

  const handlePointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const el = trackRef.current;
    if (!el || el.scrollWidth <= el.clientWidth) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;
    const dx = e.clientX - st.startX;
    if (!st.moved && Math.abs(dx) > 6) {
      st.moved = true;
      setIsDragging(true);
    }
    if (st.moved && trackRef.current) {
      trackRef.current.scrollTo({ left: st.startScrollLeft - dx, behavior: 'auto' });
    }
  };

  const endDrag = () => {
    if (!dragStateRef.current.active) return;
    const wasMoved = dragStateRef.current.moved;
    dragStateRef.current.active = false;
    setIsDragging(false);
    if (wasMoved) {
      window.setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 40);
    }
  };

  const handleClickCapture = (e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const handleScrubberPointerDown = (e) => {
    if (!hasOverflow) return;
    scrubActiveRef.current = true;
    setIsScrubbing(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
    jumpToFraction(e.clientX);
  };

  const handleScrubberPointerMove = (e) => {
    if (!scrubActiveRef.current) return;
    jumpToFraction(e.clientX);
  };

  const handleScrubberPointerUp = (e) => {
    if (!scrubActiveRef.current) return;
    scrubActiveRef.current = false;
    setIsScrubbing(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByVisualDirection(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByVisualDirection(1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      scrollToIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      scrollToIndex(items.length - 1);
    }
  };

  const arrowBtnBase =
    'carousel-side-btn inline-flex items-center justify-center w-11 h-11 rounded-full border transition-all disabled:opacity-0 disabled:pointer-events-none focus-visible:opacity-100';
  const arrowBtnAccent = accent === 'sky'
    ? 'carousel-side-btn--sky'
    : 'carousel-side-btn--teal';
  const dotActiveClass = accent === 'sky' ? 'bg-sky-400 w-6' : 'bg-teal-400 w-6';
  const thumbClass = accent === 'sky' ? 'carousel-scrubber-thumb--sky' : 'carousel-scrubber-thumb--teal';
  const thumbOffsetPct = progress * (100 - thumbWidthPct);

  const counterText = `${String(activeIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  const defaultHint = lang === 'ar' ? 'اسحب يميناً أو يساراً للتصفح' : 'Drag or swipe left & right';

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
    >
      {/* Top hint + counter */}
      {hasOverflow && (
        <div className="carousel-controls flex items-center justify-between gap-3 mb-4">
          <span className="inline-flex items-center gap-2 text-xs font-mono ink-muted">
            <MoveHorizontal size={15} className={accent === 'sky' ? 'accent-sky' : 'accent-teal'} aria-hidden="true" />
            <span>{hintText || defaultHint}</span>
          </span>

          <span className="text-xs font-mono ink-muted tabular-nums" dir="ltr" aria-live="polite">
            {counterText}
          </span>
        </div>
      )}

      {/* Single-row horizontal track with vertically centered left/right arrow controls (no side fade borders) */}
      <div className="relative">
        {hasOverflow && (
          <>
            <button
              type="button"
              onClick={() => scrollByVisualDirection(-1)}
              disabled={!canScrollLeft}
              aria-label={lang === 'ar' ? 'تحريك لليسار' : 'Scroll left'}
              className={`${arrowBtnBase} ${arrowBtnAccent} carousel-controls left-2 sm:left-3 xl:-left-6`}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollByVisualDirection(1)}
              disabled={!canScrollRight}
              aria-label={lang === 'ar' ? 'تحريك لليمين' : 'Scroll right'}
              className={`${arrowBtnBase} ${arrowBtnAccent} carousel-controls right-2 sm:right-3 xl:-right-6`}
            >
              <ChevronRight size={20} />
            </button>
          </>
        )}

        <div
          ref={trackRef}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          onClickCapture={handleClickCapture}
          onDragStart={(e) => e.preventDefault()}
          className={`carousel-track items-stretch gap-5 pt-1 pb-3 cursor-grab focus:outline-none ${isDragging || isScrubbing ? 'is-dragging' : ''}`}
        >
          {items.map((item, idx) => (
            <div
              key={item.title || idx}
              className={`flex-none snap-start flex flex-col ${itemClassName}`}
            >
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom draggable scrubber progress bar + clickable pill dots */}
      {hasOverflow && (
        <div className="carousel-footer mt-4 flex flex-col sm:flex-row sm:items-center gap-3.5">
          <div
            ref={scrubberRef}
            role="slider"
            tabIndex={0}
            aria-label={lang === 'ar' ? `مؤشر التمرير لـ ${ariaLabel}` : `Scroll slider for ${ariaLabel}`}
            aria-valuemin={1}
            aria-valuemax={items.length}
            aria-valuenow={activeIndex + 1}
            onPointerDown={handleScrubberPointerDown}
            onPointerMove={handleScrubberPointerMove}
            onPointerUp={handleScrubberPointerUp}
            onPointerCancel={handleScrubberPointerUp}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault();
                scrollByVisualDirection(-1);
              } else if (e.key === 'ArrowRight') {
                e.preventDefault();
                scrollByVisualDirection(1);
              }
            }}
            className={`carousel-scrubber-track flex-grow ${isScrubbing ? 'is-scrubbing' : ''}`}
          >
            <div
              className={`carousel-scrubber-thumb ${thumbClass}`}
              style={{
                width: `${thumbWidthPct}%`,
                insetInlineStart: `${thumbOffsetPct}%`,
              }}
            />
          </div>

          <div className="flex items-center justify-center sm:justify-end gap-1.5 shrink-0" role="tablist" aria-label={ariaLabel}>
            {items.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.title || idx}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${idx + 1}: ${item.title || ''}`}
                  onClick={() => scrollToIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-200 ${
                    isActive
                      ? dotActiveClass
                      : 'w-2 bg-slate-500/40 hover:bg-slate-400/70'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default HorizontalCarousel;
