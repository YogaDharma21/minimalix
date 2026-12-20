"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

import {
  MiniCheckReplica,
  MiniFocusReplica,
  MiniMemoReplica,
  MiniSubReplica,
} from "@/components/replicas";
import { products, socialLinks, type ProjectItem } from "@/lib/products";

const SCROLL_TARGETS = [0, 0.375, 0.625, 1] as const;

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function renderReplica(
  id: ProjectItem["id"],
  active: boolean,
  reducedMotion: boolean
) {
  switch (id) {
    case "minifocus":
      return <MiniFocusReplica active={active} reducedMotion={reducedMotion} />;
    case "minicheck":
      return <MiniCheckReplica active={active} reducedMotion={reducedMotion} />;
    case "minisub":
      return <MiniSubReplica active={active} reducedMotion={reducedMotion} />;
    case "minimemo":
      return <MiniMemoReplica active={active} reducedMotion={reducedMotion} />;
  }
}

export function Showcase() {
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const stickyStageRef = useRef<HTMLDivElement>(null);
  const deckColumnRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const desktopQueryRef = useRef<MediaQueryList | null>(null);
  const activeIndexRef = useRef(0);
  const activeHoverIndexRef = useRef<number | null>(null);
  const swipeLockUntilRef = useRef(0);
  const scrollRafRef = useRef(0);

  const [activeIndex, setActiveIndex] = useState(0);
  const [desktopActiveIndex, setDesktopActiveIndex] = useState<number | null>(
    null
  );

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const getScrollableDistance = useCallback(() => {
    const track = scrollTrackRef.current;
    const stage = stickyStageRef.current;
    if (!track || !stage) return 0;
    return Math.max(0, track.offsetHeight - stage.offsetHeight);
  }, []);

  const indexFromScroll = useCallback(() => {
    const track = scrollTrackRef.current;
    if (!track) return 0;
    const scrollable = getScrollableDistance();
    if (scrollable <= 0) return 0;
    const rect = track.getBoundingClientRect();
    const scrolled = Math.min(scrollable, Math.max(0, -rect.top));
    const progress = scrolled / scrollable;
    if (progress < 0.25) return 0;
    if (progress < 0.5) return 1;
    if (progress < 0.75) return 2;
    return 3;
  }, [getScrollableDistance]);

  const applyMobileIndex = useCallback(
    (index: number, shouldScroll: boolean) => {
      const clamped = Math.max(0, Math.min(products.length - 1, index));
      if (clamped === activeIndexRef.current) return;
      activeIndexRef.current = clamped;
      setActiveIndex(clamped);
      if (shouldScroll) {
        const targetOffset = SCROLL_TARGETS[clamped] ?? 0;
        const targetY = Math.round(getScrollableDistance() * targetOffset);
        swipeLockUntilRef.current = Date.now() + 650;
        window.scrollTo({
          top: targetY,
          behavior: reducedMotionRef.current ? "auto" : "smooth",
        });
      }
    },
    [getScrollableDistance]
  );

  const clearDesktopActive = useCallback(() => {
    if (!desktopQueryRef.current?.matches) return;
    activeHoverIndexRef.current = null;
    setDesktopActiveIndex(null);
    setActiveIndex(0);
  }, []);

  const activateRow = useCallback((index: number) => {
    if (!desktopQueryRef.current?.matches) return;
    activeHoverIndexRef.current = index;
    setDesktopActiveIndex(index);
    setActiveIndex(index);
  }, []);

  useEffect(() => {
    const track = scrollTrackRef.current;
    const deckColumn = deckColumnRef.current;
    if (!track || !deckColumn) return;

    const desktopQuery = window.matchMedia("(min-width: 960px)");
    desktopQueryRef.current = desktopQuery;

    const updateMobileDeckScale = () => {
      if (desktopQuery.matches) return;
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const frontWidth = Math.min(326, Math.max(220, vw - 64));
      const scale = frontWidth / 360;
      track.style.setProperty("--mobile-deck-scale", scale.toFixed(4));
    };

    const onScroll = () => {
      if (desktopQuery.matches) return;
      if (Date.now() < swipeLockUntilRef.current) return;
      if (scrollRafRef.current) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = 0;
        const nextIdx = indexFromScroll();
        if (nextIdx !== activeIndexRef.current) {
          applyMobileIndex(nextIdx, false);
        }
      });
    };

    let touchStartX = 0;
    let touchStartY = 0;
    let trackingTouch = false;

    const onTouchStart = (event: TouchEvent) => {
      if (desktopQuery.matches || event.touches.length !== 1) return;
      const touch = event.touches[0];
      if (!touch) return;
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
      trackingTouch = true;
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (
        !trackingTouch ||
        desktopQuery.matches ||
        event.changedTouches.length !== 1
      ) {
        return;
      }
      trackingTouch = false;
      const touch = event.changedTouches[0];
      if (!touch) return;
      const dx = touch.clientX - touchStartX;
      const dy = touch.clientY - touchStartY;
      if (Math.abs(dx) < 36 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      const nextIdx =
        dx < 0 ? activeIndexRef.current + 1 : activeIndexRef.current - 1;
      applyMobileIndex(nextIdx, true);
    };

    const onEnvChange = () => {
      updateMobileDeckScale();
      if (desktopQuery.matches) {
        activeHoverIndexRef.current = null;
        setDesktopActiveIndex(null);
        setActiveIndex(0);
      } else {
        setDesktopActiveIndex(null);
        applyMobileIndex(indexFromScroll(), false);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (event.key === "Escape") {
        clearDesktopActive();
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(updateMobileDeckScale)
        : null;
    resizeObserver?.observe(track);

    updateMobileDeckScale();
    if (!desktopQuery.matches) {
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = 0;
        const nextIdx = indexFromScroll();
        if (nextIdx !== activeIndexRef.current) {
          applyMobileIndex(nextIdx, false);
        }
      });
    }

    desktopQuery.addEventListener("change", onEnvChange);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateMobileDeckScale, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    deckColumn.addEventListener("touchstart", onTouchStart, { passive: true });
    deckColumn.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = 0;
      }
      desktopQuery.removeEventListener("change", onEnvChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateMobileDeckScale);
      document.removeEventListener("keydown", onKeyDown);
      deckColumn.removeEventListener("touchstart", onTouchStart);
      deckColumn.removeEventListener("touchend", onTouchEnd);
      desktopQueryRef.current = null;
    };
  }, [applyMobileIndex, clearDesktopActive, indexFromScroll]);

  const currentWhisper = products[activeIndex]?.whisper ?? products[0]!.whisper;

  return (
    <div className="scroll-track" ref={scrollTrackRef}>
      <div className="sticky-stage" ref={stickyStageRef}>
        <header className="site-header">
          <h1 className="brand">Minimalix</h1>
        </header>

        <main className="stage">
          <div className="stage-grid">
            <div
              className="deck-column"
              ref={deckColumnRef}
              aria-hidden="true"
            >
              <div className="deck-scaler">
                <div className="deck-stack">
                  {products.map((project, index) => {
                    const offset =
                      (index - activeIndex + products.length) % products.length;
                    return (
                      <div
                        key={project.id}
                        className="deck-card"
                        data-card={project.id}
                        data-offset={offset}
                      >
                        {renderReplica(
                          project.id,
                          activeIndex === index,
                          reducedMotion
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <ul
              className={
                desktopActiveIndex !== null
                  ? "project-list has-active"
                  : "project-list"
              }
              ref={listRef}
              aria-label="Projects"
              onPointerLeave={() => {
                if (!desktopQueryRef.current?.matches) return;
                const focused =
                  listRef.current?.querySelector<HTMLAnchorElement>(
                    ".project-row:focus-visible"
                  );
                if (focused) {
                  const focusedIndex = products.findIndex(
                    (product) => product.id === focused.dataset.project
                  );
                  if (focusedIndex >= 0) {
                    activateRow(focusedIndex);
                    return;
                  }
                }
                clearDesktopActive();
              }}
            >
              {products.map((project, index) => {
                const isRowActive =
                  desktopActiveIndex !== null
                    ? desktopActiveIndex === index
                    : activeIndex === index;

                return (
                  <li key={project.id} className="project-item">
                    <a
                      className={
                        isRowActive ? "project-row is-active" : "project-row"
                      }
                      data-project={project.id}
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onPointerEnter={(event) => {
                        if (event.pointerType === "touch") return;
                        activateRow(index);
                      }}
                      onFocus={(event) => {
                        if (!desktopQueryRef.current?.matches) return;
                        let visibleFocus = false;
                        try {
                          visibleFocus =
                            event.currentTarget.matches(":focus-visible");
                        } catch {
                          visibleFocus = true;
                        }
                        if (visibleFocus) activateRow(index);
                      }}
                      onBlur={() => {
                        if (activeHoverIndexRef.current === index) {
                          clearDesktopActive();
                        }
                      }}
                    >
                      <span className="row-whisper">{project.whisper}</span>
                      <span className="row-title">{project.name}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <p className="mobile-whisper">{currentWhisper}</p>
          </div>
        </main>

        <footer className="site-footer">
          <nav className="social-nav" aria-label="Social links">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                className="social-link"
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </footer>
      </div>
    </div>
  );
}
