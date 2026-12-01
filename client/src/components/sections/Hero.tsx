import { useCallback, useEffect, useRef, useState } from "react";
import type {
  FocusEvent,
  KeyboardEvent,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
} from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HackathonBanner } from "./HackathonBanner";
import "./Hero.css";

const SLIDE_DURATIONS = [6000, 14000] as const;
const MOBILE_READ_PAUSE_MS = 20_000;

type SlideDirection = "next" | "previous";
type SlideExit = { index: number; direction: SlideDirection } | null;

type PauseState = {
  reducedMotion: boolean;
  hover: boolean;
  held: boolean;
  focus: boolean;
  hidden: boolean;
  readingUntil: number;
};

type PointerGesture = {
  pointerId: number;
  pointerType: string;
  startX: number;
  startY: number;
  startedInHackathon: boolean;
  isScrolling: boolean;
};

function isPaused(state: PauseState, now: number) {
  return (
    state.reducedMotion ||
    state.hover ||
    state.held ||
    state.focus ||
    state.hidden ||
    state.readingUntil > now
  );
}

export function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideExit, setSlideExit] = useState<SlideExit>(null);
  const [pauseState, setPauseState] = useState<PauseState>(() => {
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return {
      reducedMotion,
      hover: false,
      held: false,
      focus: false,
      hidden: typeof document !== "undefined" && document.visibilityState === "hidden",
      readingUntil: 0,
    };
  });
  const [lastChangeWasUser, setLastChangeWasUser] = useState(false);
  const pauseStateRef = useRef(pauseState);
  const activeSlideRef = useRef(activeSlide);
  const elapsedRef = useRef(0);
  const lastFrameRef = useRef<number | null>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const pointerGestureRef = useRef<PointerGesture | null>(null);
  const swipeConsumedAtRef = useRef<number | null>(null);
  const ignoreNextTouchClickRef = useRef(false);
  const changeSlideRef = useRef<
    (nextSlide: number, direction: SlideDirection, userInitiated: boolean) => void
  >(() => {});
  const pointerMoveRef = useRef<(event: globalThis.PointerEvent) => void>(() => {});
  const pointerFinishRef = useRef<
    (event: globalThis.PointerEvent, cancelled: boolean) => void
  >(() => {});

  const updatePauseState = useCallback((patch: Partial<PauseState>) => {
    const next = { ...pauseStateRef.current, ...patch };
    pauseStateRef.current = next;
    if (isPaused(next, performance.now())) lastFrameRef.current = null;
    setPauseState(next);
  }, []);

  const changeSlide = (
    nextSlide: number,
    direction: SlideDirection,
    userInitiated: boolean,
  ) => {
    const currentSlide = activeSlideRef.current;
    if (nextSlide !== currentSlide) {
      setSlideExit({ index: currentSlide, direction });
      activeSlideRef.current = nextSlide;
      setActiveSlide(nextSlide);
    }

    elapsedRef.current = 0;
    lastFrameRef.current = null;
    if (progressRef.current) progressRef.current.style.transform = "scaleX(0)";
    setLastChangeWasUser(userInitiated);
    if (userInitiated) updatePauseState({ focus: false, readingUntil: 0 });
  };
  changeSlideRef.current = changeSlide;

  useEffect(() => {
    let frameId = 0;

    const tick = (timestamp: number) => {
      let state = pauseStateRef.current;
      if (state.readingUntil > 0 && timestamp >= state.readingUntil) {
        state = { ...state, readingUntil: 0 };
        pauseStateRef.current = state;
        setPauseState(state);
      }

      if (isPaused(state, timestamp)) {
        lastFrameRef.current = null;
      } else if (lastFrameRef.current === null) {
        lastFrameRef.current = timestamp;
      } else {
        elapsedRef.current += timestamp - lastFrameRef.current;
        lastFrameRef.current = timestamp;

        const slide = activeSlideRef.current;
        const duration = SLIDE_DURATIONS[slide];
        const progress = Math.min(elapsedRef.current / duration, 1);
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }

        if (elapsedRef.current >= duration) {
          changeSlideRef.current((slide + 1) % SLIDE_DURATIONS.length, "next", false);
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (!slideExit) return;
    const timeoutId = window.setTimeout(() => setSlideExit(null), 700);
    return () => window.clearTimeout(timeoutId);
  }, [slideExit]);

  useEffect(() => {
    const handleVisibilityChange = () => {
      updatePauseState({ hidden: document.visibilityState === "hidden" });
    };
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreferenceChange = () => {
      updatePauseState({ reducedMotion: motionPreference.matches });
    };
    const handlePointerMove = (event: globalThis.PointerEvent) => {
      pointerMoveRef.current(event);
    };
    const handlePointerUp = (event: globalThis.PointerEvent) => {
      pointerFinishRef.current(event, false);
    };
    const handlePointerCancel = (event: globalThis.PointerEvent) => {
      pointerFinishRef.current(event, true);
    };

    handleVisibilityChange();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    if (typeof motionPreference.addEventListener === "function") {
      motionPreference.addEventListener("change", handleMotionPreferenceChange);
    } else {
      motionPreference.addListener(handleMotionPreferenceChange);
    }
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("pointercancel", handlePointerCancel);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      if (typeof motionPreference.removeEventListener === "function") {
        motionPreference.removeEventListener("change", handleMotionPreferenceChange);
      } else {
        motionPreference.removeListener(handleMotionPreferenceChange);
      }
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerCancel);
    };
  }, [updatePauseState]);

  const playbackPaused = isPaused(pauseState, performance.now());
  const transientPause =
    pauseState.hover ||
    pauseState.held ||
    pauseState.focus ||
    pauseState.hidden ||
    pauseState.readingUntil > performance.now();

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeSlide((activeSlideRef.current + 1) % SLIDE_DURATIONS.length, "next", true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeSlide((activeSlideRef.current + 1) % SLIDE_DURATIONS.length, "previous", true);
    }
  };

  const handleBlurCapture = (event: FocusEvent<HTMLElement>) => {
    const nextTarget = event.relatedTarget;
    const nextElement = nextTarget instanceof Element ? nextTarget : null;
    const focusRemainsInSlide = Boolean(
      nextElement?.closest(".hero-slide--active") &&
        !nextElement.closest(".hero-slider-controls"),
    );
    updatePauseState({ focus: focusRemainsInSlide });
  };

  const handleFocusCapture = (event: FocusEvent<HTMLElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    updatePauseState({
      focus: Boolean(
        target?.closest(".hero-slide--active") &&
          !target.closest(".hero-slider-controls"),
      ),
    });
  };

  const handlePointerMove = (event: globalThis.PointerEvent) => {
    const gesture = pointerGestureRef.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    if (
      gesture.pointerType === "touch" &&
      !gesture.isScrolling &&
      Math.abs(deltaY) > 12 &&
      Math.abs(deltaY) > Math.abs(deltaX)
    ) {
      gesture.isScrolling = true;
      updatePauseState({ held: false });
    }
  };

  pointerMoveRef.current = handlePointerMove;

  const handlePointerFinish = (
    event: globalThis.PointerEvent,
    cancelled: boolean,
  ) => {
    const gesture = pointerGestureRef.current;
    if (!gesture || event.pointerId !== gesture.pointerId) return;
    pointerGestureRef.current = null;

    const deltaX = event.clientX - gesture.startX;
    const deltaY = event.clientY - gesture.startY;
    const isSwipe =
      !cancelled &&
      (gesture.pointerType === "touch" || gesture.pointerType === "pen") &&
      !gesture.isScrolling &&
      Math.abs(deltaX) >= 55;
    const isTap =
      !cancelled &&
      gesture.pointerType === "touch" &&
      !gesture.isScrolling &&
      Math.abs(deltaX) < 12 &&
      Math.abs(deltaY) < 12 &&
      gesture.startedInHackathon;
    const patch: Partial<PauseState> = { held: false };

    if (gesture.pointerType === "touch" && gesture.isScrolling) {
      ignoreNextTouchClickRef.current = true;
    }
    if (isTap) patch.readingUntil = performance.now() + MOBILE_READ_PAUSE_MS;
    updatePauseState(patch);

    if (isSwipe) {
      swipeConsumedAtRef.current = performance.now();
      changeSlide(
        (activeSlideRef.current + 1) % SLIDE_DURATIONS.length,
        deltaX < 0 ? "next" : "previous",
        true,
      );
    }
  };
  pointerFinishRef.current = handlePointerFinish;

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    ignoreNextTouchClickRef.current = false;
    pointerGestureRef.current = {
      pointerId: event.pointerId,
      pointerType: event.pointerType,
      startX: event.clientX,
      startY: event.clientY,
      startedInHackathon: Boolean(
        target?.closest(".hero-slide--active")?.querySelector(".hackathon-slide-content"),
      ),
      isScrolling: false,
    };
    updatePauseState({ held: true });
  };

  const handleClickCapture = (event: MouseEvent<HTMLElement>) => {
    const target = event.target instanceof Element ? event.target : null;
    const swipeAt = swipeConsumedAtRef.current;
    if (swipeAt !== null) {
      if (
        performance.now() - swipeAt < 300 &&
        !target?.closest(".hero-slider-controls")
      ) {
        event.preventDefault();
        event.stopPropagation();
      }
      swipeConsumedAtRef.current = null;
    }

    const clickedHackathon = Boolean(
      target?.closest(".hero-slide--active")?.querySelector(".hackathon-slide-content"),
    );
    const ignoredScrollClick = ignoreNextTouchClickRef.current && event.detail > 0;
    if (event.detail > 0) ignoreNextTouchClickRef.current = false;
    if (
      clickedHackathon &&
      !ignoredScrollClick &&
      window.matchMedia("(hover: none)").matches &&
      event.detail > 0
    ) {
      updatePauseState({ readingUntil: performance.now() + MOBILE_READ_PAUSE_MS });
    }
  };

  const getSlideClass = (index: number) => {
    if (activeSlide === index) {
      const enterDirection = slideExit?.direction === "next" ? "right" : "left";
      return `hero-slide hero-slide--active${slideExit ? ` hero-slide--enter-from-${enterDirection}` : ""}`;
    }

    if (slideExit?.index === index) {
      const exitDirection = slideExit.direction === "next" ? "left" : "right";
      return `hero-slide hero-slide--outgoing hero-slide--exit-${exitDirection}`;
    }

    const offDirection = activeSlide === 0 ? "right" : "left";
    return `hero-slide hero-slide--inactive hero-slide--off-${offDirection}`;
  };

  return (
    <section
      className="hero-slider relative h-screen flex items-center justify-center overflow-hidden"
      role="region"
      aria-roledescription="carousel"
      aria-label="FutureGPT homepage highlights"
      aria-live={playbackPaused || lastChangeWasUser ? "polite" : "off"}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onFocusCapture={handleFocusCapture}
      onBlurCapture={handleBlurCapture}
      onPointerDown={handlePointerDown}
      onClickCapture={handleClickCapture}
      onContextMenu={(event) => {
        if (window.matchMedia("(hover: none)").matches) event.preventDefault();
      }}
    >
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/gif/as.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/90 to-blue-600/90 mix-blend-multiply" />
      </div>

      <div
        className="hero-slide-stage"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") updatePauseState({ hover: true });
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") updatePauseState({ hover: false });
        }}
      >
        <div
          className={getSlideClass(0)}
          aria-hidden={activeSlide !== 0}
          role="group"
          aria-roledescription="slide"
          aria-label="1 of 2: Welcome"
        >
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <button
              type="button"
              className="hero-promo-pill"
              tabIndex={activeSlide === 0 ? undefined : -1}
              onClick={() => changeSlide(1, "next", true)}
            >
              Hackathon registrations open <span aria-hidden="true">→</span>
            </button>
            <img
              src="/icons/fg.png"
              alt="FutureGPT"
              className="w-32 h-32 mx-auto"
            />
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Welcome to <span className="text-yellow-300">FutureGPT</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
              India's Premier Community for Emerging Technologies
            </p>
            <div className="flex justify-center gap-4">
              <Link to="/signup" tabIndex={activeSlide === 0 ? undefined : -1}>
                <button
                  type="button"
                  tabIndex={activeSlide === 0 ? undefined : -1}
                  className="px-8 py-3 bg-yellow-400 text-blue-900 rounded-full font-medium hover:bg-yellow-300 transition-colors flex items-center"
                >
                  Join Community
                  <ArrowRight className="ml-2 h-5 w-5" />
                </button>
              </Link>
              <Link to="/about" tabIndex={activeSlide === 0 ? undefined : -1}>
                <button
                  type="button"
                  tabIndex={activeSlide === 0 ? undefined : -1}
                  className="px-8 py-3 border-2 border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors"
                >
                  Learn More
                </button>
              </Link>
            </div>
          </div>
        </div>

        <div
          className={getSlideClass(1)}
          aria-hidden={activeSlide !== 1}
          role="group"
          aria-roledescription="slide"
          aria-label="2 of 2: December Online Hackathon 2026"
        >
          <HackathonBanner active={activeSlide === 1} />
        </div>
      </div>

      <div
        className={`hero-slider-controls${transientPause ? " is-transient-paused" : ""}`}
      >
        <div className="hero-slider-control-row">
          <div className="hero-slider-dots" aria-label="Choose slide">
            {[0, 1].map((slide) => (
              <button
                type="button"
                className={`hero-slider-dot${activeSlide === slide ? " is-active" : ""}`}
                key={slide}
                aria-label={`Go to slide ${slide + 1}: ${slide === 0 ? "Welcome" : "December Online Hackathon 2026"}`}
                aria-pressed={activeSlide === slide}
                onClick={() => {
                  changeSlide(
                    slide,
                    slide > activeSlideRef.current ? "next" : "previous",
                    true,
                  );
                }}
              />
            ))}
          </div>
        </div>
        <div className="hero-slider-progress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
