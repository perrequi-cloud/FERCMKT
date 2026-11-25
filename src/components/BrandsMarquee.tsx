import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG, BrandLogoItem } from '../data/siteConfig';

interface BrandLogoCardProps {
  item: BrandLogoItem;
  isDuplicate?: boolean;
  shouldSuppressClick: () => boolean;
}

const BrandLogoCard: React.FC<BrandLogoCardProps> = ({
  item,
  isDuplicate = false,
  shouldSuppressClick,
}) => {
  const [hasError, setHasError] = useState(false);

  const imageElement = !hasError ? (
    <img
      src={item.logoSrc}
      alt={isDuplicate ? '' : item.alt}
      draggable={false}
      onError={() => setHasError(true)}
      className="h-14 sm:h-16 md:h-[4.25rem] w-auto max-w-[145px] sm:max-w-[185px] md:max-w-[205px] object-contain select-none pointer-events-none opacity-90 group-hover:opacity-100 group-hover:scale-105 group-hover:drop-shadow-[0_0_20px_rgba(154,230,0,0.38)] transition-all duration-300"
    />
  ) : (
    <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-zinc-300 whitespace-nowrap select-none">
      {item.name}
    </span>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={isDuplicate ? -1 : 0}
        aria-hidden={isDuplicate ? 'true' : undefined}
        draggable={false}
        onClick={(e) => {
          if (shouldSuppressClick()) {
            e.preventDefault();
          }
        }}
        className="group relative inline-flex items-center justify-center py-2 px-1 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9AE600] rounded-lg"
      >
        {imageElement}
      </a>
    );
  }

  return (
    <div
      aria-hidden={isDuplicate ? 'true' : undefined}
      className="group relative inline-flex items-center justify-center py-2 px-1 shrink-0"
    >
      {imageElement}
    </div>
  );
};

export const BrandsMarquee: React.FC = () => {
  const { brandsSection } = SITE_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const firstSetRef = useRef<HTMLDivElement | null>(null);

  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [cursorSpot, setCursorSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  // Mutable animation & drag state refs for 60fps smoothness without React re-render overhead
  const offsetRef = useRef<number>(0);
  const isHoveredRef = useRef<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const dragStartXRef = useRef<number>(0);
  const dragLastXRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const reducedMotionRef = useRef<boolean>(false);

  useEffect(() => {
    isHoveredRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    isDraggingRef.current = isDragging;
  }, [isDragging]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionRef.current = mediaQuery.matches;
    const listener = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, []);

  const applyTransform = () => {
    const trackEl = trackRef.current;
    const firstSetEl = firstSetRef.current;
    if (!trackEl || !firstSetEl) return;

    const singleWidth = firstSetEl.offsetWidth;
    if (singleWidth > 0) {
      offsetRef.current = ((offsetRef.current % singleWidth) + singleWidth) % singleWidth;
    }
    trackEl.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
  };

  useEffect(() => {
    let animationFrameId: number;
    let lastTimestamp = performance.now();
    const SPEED_PX_PER_SEC = 44; // Slow, fluid, elegant right-to-left motion

    const step = (now: number) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.1);
      lastTimestamp = now;

      if (
        !reducedMotionRef.current &&
        !isHoveredRef.current &&
        !isDraggingRef.current
      ) {
        offsetRef.current += SPEED_PX_PER_SEC * dt;
        applyTransform();
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setCursorSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleSectionMouseLeave = () => {
    setCursorSpot((prev) => ({ ...prev, active: false }));
    setIsHovered(false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Only primary mouse button or touch/pen
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    dragDistanceRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    dragDistanceRef.current += Math.abs(deltaX);

    // Dragging right (deltaX > 0) moves ribbon right (decreases offsetRef)
    // Dragging left (deltaX < 0) moves ribbon left (increases offsetRef)
    offsetRef.current -= deltaX;
    applyTransform();
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    isDraggingRef.current = false;
  };

  const shouldSuppressClick = () => dragDistanceRef.current > 6;

  if (!brandsSection || brandsSection.items.length === 0) {
    return null;
  }

  return (
    <section
      id="marcas"
      ref={sectionRef}
      aria-label={brandsSection.kicker}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative py-10 sm:py-12 bg-[#050505] border-b border-white/[0.06] overflow-hidden select-none"
    >
      {/* Subtle lime-green illumination that follows the cursor over the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursorSpot.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${cursorSpot.x}px ${cursorSpot.y}px, rgba(154, 230, 0, 0.11), transparent 75%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mb-7 sm:mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5 sm:gap-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-[#9AE600] shadow-[0_0_8px_#9AE600]"
            />
            <h2 className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.26em] text-[#9AE600]">
              {brandsSection.kicker}
            </h2>
          </div>

          {brandsSection.subtitle && (
            <p className="text-xs sm:text-sm text-zinc-400 font-medium">
              {brandsSection.subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Continuous Horizontal Ribbon with Drag & Touch-Swipe Support */}
      <div
        role="region"
        aria-label="Cinta deslizante de marcas y proyectos"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={() => setIsHovered(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={`relative z-10 w-full overflow-hidden touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Left & Right gradient fade masks integrated with #050505 background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 sm:w-28 bg-gradient-to-r from-[#050505] via-[#050505]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 sm:w-28 bg-gradient-to-l from-[#050505] via-[#050505]/85 to-transparent"
        />

        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform py-2"
        >
          {/* Primary Set of Brand Logos */}
          <div
            ref={firstSetRef}
            className="flex items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16 shrink-0"
          >
            {brandsSection.items.map((item) => (
              <BrandLogoCard
                key={item.id}
                item={item}
                shouldSuppressClick={shouldSuppressClick}
              />
            ))}
          </div>

          {/* Duplicate Set for Seamless Infinite Loop in Both Directions */}
          <div
            className="flex items-center gap-10 sm:gap-14 md:gap-16 pr-10 sm:pr-14 md:pr-16 shrink-0"
            aria-hidden="true"
          >
            {brandsSection.items.map((item) => (
              <BrandLogoCard
                key={`${item.id}-duplicate`}
                item={item}
                isDuplicate
                shouldSuppressClick={shouldSuppressClick}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
