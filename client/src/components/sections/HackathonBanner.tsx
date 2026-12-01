import { memo, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./HackathonBanner.css";

const REGISTRATION_URL = "https://forms.cloud.microsoft/r/E1uYk8HEQV";
const SPONSOR_URL = "https://be4breach.com/";
const REGISTRATION_OPENS_AT = Date.parse("2026-12-01T00:00:00+05:30");
const REGISTRATION_CLOSES_AT = Date.parse("2026-12-14T23:59:59.999+05:30");

type Countdown = {
  label: string;
  values: number[];
  closed: boolean;
};

function getCountdown(now: number | null): Countdown {
  if (now === null) {
    return { label: "Registrations open in", values: [0, 0, 0, 0], closed: false };
  }

  if (now > REGISTRATION_CLOSES_AT) {
    return { label: "Registrations are closed", values: [0, 0, 0, 0], closed: true };
  }

  const isBeforeOpening = now < REGISTRATION_OPENS_AT;
  const target = isBeforeOpening ? REGISTRATION_OPENS_AT : REGISTRATION_CLOSES_AT;
  let secondsRemaining = Math.max(0, Math.floor((target - now) / 1000));

  const days = Math.floor(secondsRemaining / 86400);
  secondsRemaining %= 86400;
  const hours = Math.floor(secondsRemaining / 3600);
  secondsRemaining %= 3600;
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;

  return {
    label: isBeforeOpening ? "Registrations open in" : "Registrations close in",
    values: [days, hours, minutes, seconds],
    closed: false,
  };
}

function CountdownDigit({ digit }: { digit: string }) {
  const [currentDigit, setCurrentDigit] = useState(digit);
  const [previousDigit, setPreviousDigit] = useState<string | null>(null);

  useEffect(() => {
    if (digit === currentDigit) return;
    setPreviousDigit(currentDigit);
    setCurrentDigit(digit);
  }, [currentDigit, digit]);

  useEffect(() => {
    if (previousDigit === null) return;
    const timeoutId = window.setTimeout(() => setPreviousDigit(null), 360);
    return () => window.clearTimeout(timeoutId);
  }, [previousDigit]);

  return (
    <span className="hackathon-digit-window" aria-hidden="true">
      {previousDigit !== null && (
        <span className="hackathon-digit hackathon-digit--old">{previousDigit}</span>
      )}
      <span className="hackathon-digit hackathon-digit--new" key={currentDigit}>
        {currentDigit}
      </span>
    </span>
  );
}

function CountdownCard({
  label,
  value,
  isSeconds,
}: {
  label: string;
  value: number;
  isSeconds: boolean;
}) {
  const [isTicking, setIsTicking] = useState(false);
  const previousValue = useRef(value);
  const displayValue = String(value).padStart(2, "0");

  useEffect(() => {
    if (!isSeconds || previousValue.current === value) return;
    previousValue.current = value;
    setIsTicking(true);
    const timeoutId = window.setTimeout(() => setIsTicking(false), 420);
    return () => window.clearTimeout(timeoutId);
  }, [isSeconds, value]);

  return (
    <div
      className={`hackathon-count-card${isSeconds ? " hackathon-count-card--seconds" : ""}${isTicking ? " is-ticking" : ""}`}
    >
      <span className="hackathon-count-display" aria-label={`${label}: ${displayValue}`}>
        {displayValue.split("").map((digit, index) => (
          <CountdownDigit digit={digit} key={index} />
        ))}
      </span>
      <span className="hackathon-count-unit">{label}</span>
    </div>
  );
}

function RegistrationButton({
  closed,
  active,
}: {
  closed: boolean;
  active: boolean;
}) {
  if (closed) {
    return (
      <button
        className="hackathon-register is-disabled"
        type="button"
        disabled
        tabIndex={active ? undefined : -1}
      >
        Registrations Closed
      </button>
    );
  }

  return (
    <a
      className="hackathon-register"
      href={REGISTRATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={active ? undefined : -1}
    >
      REGISTER NOW <span aria-hidden="true">→</span>
    </a>
  );
}

const countdownUnits = ["Days", "Hours", "Minutes", "Seconds"];

const highlightChips = [
  "AI + Cybersecurity tracks",
  "No training needed",
  "2 judges · 3 stages",
];

const eventTimeline = [
  {
    id: "open",
    date: "1 Dec",
    event: "Open",
    captionTitle: "Registrations open",
    captionDescription: "Idea pitch registrations open",
    nextLabel: "Registrations close",
    description: "Idea pitch registrations open",
    startAt: Date.parse("2026-12-01T00:00:00+05:30"),
    endAt: Date.parse("2026-12-13T23:59:59.999+05:30"),
  },
  {
    id: "close",
    date: "14 Dec",
    event: "Close",
    captionTitle: "Registrations close",
    captionDescription: "Last day to register",
    nextLabel: "Top 100",
    description: "Last day to register",
    startAt: Date.parse("2026-12-14T00:00:00+05:30"),
    endAt: Date.parse("2026-12-14T23:59:59.999+05:30"),
  },
  {
    id: "top-100",
    date: "15 Dec",
    event: "Top 100",
    captionTitle: "Top 100",
    captionDescription: "Participants announced",
    nextLabel: "Build",
    description: "Top 100 participants announced",
    startAt: Date.parse("2026-12-15T00:00:00+05:30"),
    endAt: Date.parse("2026-12-15T23:59:59.999+05:30"),
  },
  {
    id: "build",
    date: "16 Dec",
    event: "Build",
    captionTitle: "Build",
    captionDescription: "Build your prototype",
    nextLabel: "Submit",
    description: "Build your prototype",
    startAt: Date.parse("2026-12-16T00:00:00+05:30"),
    endAt: Date.parse("2026-12-16T23:59:59.999+05:30"),
  },
  {
    id: "submit",
    date: "17 Dec",
    event: "Submit",
    captionTitle: "Submit",
    captionDescription: "Submit GitHub + 3-min demo by evening",
    nextLabel: "Judging",
    description: "Submit GitHub + 3-min demo by evening",
    startAt: Date.parse("2026-12-17T00:00:00+05:30"),
    endAt: Date.parse("2026-12-17T23:59:59.999+05:30"),
  },
  {
    id: "judging",
    date: "18–19 Dec",
    event: "Judging",
    captionTitle: "Judging",
    captionDescription: "Judges shortlist the Top 10",
    nextLabel: "Grand Finale",
    description: "Judges shortlist the Top 10, results on the evening of 19 Dec",
    startAt: Date.parse("2026-12-18T00:00:00+05:30"),
    endAt: Date.parse("2026-12-19T23:59:59.999+05:30"),
  },
  {
    id: "finale",
    date: "20 Dec",
    event: "Grand Finale",
    captionTitle: "Grand Finale",
    captionDescription: "Top 10 pitch live, one winner crowned",
    nextLabel: null,
    description: "Top 10 pitch live, one winner crowned",
    startAt: Date.parse("2026-12-20T00:00:00+05:30"),
    endAt: Date.parse("2026-12-20T23:59:59.999+05:30"),
  },
];

type TimelineStatus = "done" | "live" | "upcoming";

type TimelineSnapshot = {
  stages: Array<(typeof eventTimeline)[number] & { status: TimelineStatus }>;
  progress: number;
  caption: string;
  next: string | null;
};

function getTimelineSnapshot(now: number | null): TimelineSnapshot {
  const firstStage = eventTimeline[0];
  const lastStage = eventTimeline[eventTimeline.length - 1];

  if (now === null || now < firstStage.startAt) {
    return {
      stages: eventTimeline.map((stage) => ({ ...stage, status: "upcoming" })),
      progress: 0,
      caption: "Starts 1 Dec",
      next: null,
    };
  }

  if (now > lastStage.endAt) {
    return {
      stages: eventTimeline.map((stage) => ({ ...stage, status: "done" })),
      progress: 1,
      caption: "Hackathon completed",
      next: null,
    };
  }

  const liveIndex = eventTimeline.findIndex(
    (stage) => now >= stage.startAt && now <= stage.endAt,
  );
  const liveStage = eventTimeline[liveIndex];
  const duration = liveStage.endAt - liveStage.startAt + 1;
  const elapsed = Math.min(1, Math.max(0, (now - liveStage.startAt) / duration));
  const dayOfOpen = Math.min(
    14,
    Math.floor((now - firstStage.startAt) / 86_400_000) + 1,
  );
  const nextStage = eventTimeline[liveIndex + 1];

  return {
    stages: eventTimeline.map((stage, index) => ({
      ...stage,
      status: index < liveIndex ? "done" : index === liveIndex ? "live" : "upcoming",
    })),
    progress: Math.min(1, (liveIndex + elapsed) / (eventTimeline.length - 1)),
    caption: liveStage.id === "open"
      ? `LIVE NOW · Registrations open · Day ${dayOfOpen} of 14`
      : `LIVE NOW · ${liveStage.captionTitle} · ${liveStage.captionDescription}`,
    next: nextStage && liveStage.nextLabel
      ? `Next: ${liveStage.nextLabel} · ${nextStage.date}`
      : null,
  };
}

const HackathonTimeline = memo(function HackathonTimeline({
  timeline,
  active,
}: {
  timeline: TimelineSnapshot;
  active: boolean;
}) {
  const progressStyle: CSSProperties & { "--timeline-progress": number } = {
    "--timeline-progress": timeline.progress,
  };

  return (
    <div className="hackathon-timeline-block hackathon-stage hackathon-stage--9">
      <p className="hackathon-timeline-caption" aria-live="polite">
        <span>{timeline.caption}</span>
        {timeline.next && <span className="hackathon-timeline-next">{timeline.next}</span>}
      </p>
      <div className="hackathon-timeline-track">
        <span
          className="hackathon-timeline-progress"
          aria-hidden="true"
          style={progressStyle}
        />
        <ol className="hackathon-timeline" aria-label="Hackathon timeline">
          {timeline.stages.map((stage) => (
            <li
              className={`hackathon-timeline-item is-${stage.status}`}
              key={stage.id}
            >
              <span
                className="hackathon-timeline-dot"
                role="img"
                aria-label={`${stage.event}, ${stage.status === "done" ? "completed" : stage.status === "live" ? "in progress" : "upcoming"}`}
                aria-current={stage.status === "live" ? "step" : undefined}
                aria-describedby={`hackathon-timeline-tooltip-${stage.id}`}
                tabIndex={active ? 0 : -1}
              >
                {stage.status === "done" && (
                  <span className="hackathon-timeline-check" aria-hidden="true">✓</span>
                )}
              </span>
              <span
                className="hackathon-timeline-tooltip"
                id={`hackathon-timeline-tooltip-${stage.id}`}
                role="tooltip"
              >
                {stage.description}
              </span>
              {stage.status === "live" && (
                <span className="hackathon-timeline-live-badge" aria-hidden="true">
                  LIVE
                </span>
              )}
              <time>{stage.date}</time>
              <span className="hackathon-timeline-event">{stage.event}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});

export function HackathonBanner({ active }: { active: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  const countdown = getCountdown(now);
  const timelineMinute = now === null ? null : Math.floor(now / 60_000) * 60_000;
  const timeline = useMemo(() => getTimelineSnapshot(timelineMinute), [timelineMinute]);

  useEffect(() => {
    let timeoutId: number | undefined;

    const updateTime = () => {
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      timeoutId = undefined;
      if (document.visibilityState === "hidden") return;

      const currentTime = Date.now();
      setNow(currentTime);
      timeoutId = window.setTimeout(updateTime, 1000 - (currentTime % 1000));
    };

    document.addEventListener("visibilitychange", updateTime);
    updateTime();
    return () => {
      document.removeEventListener("visibilitychange", updateTime);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  return (
    <div className="hackathon-slide-content" aria-labelledby="hackathon-title">
      <div className="hackathon-local-orbs" aria-hidden="true">
        <span className="hackathon-orb hackathon-orb-emerald" />
        <span className="hackathon-orb hackathon-orb-green" />
        <span className="hackathon-orb hackathon-orb-gold" />
      </div>

      <div className="hackathon-slide-layout">
        <div className="hackathon-main-column">
          <p className="hackathon-eyebrow hackathon-stage hackathon-stage--1">
            <span className="hackathon-live-dot" aria-hidden="true" />
            Upcoming event
          </p>
          <h2
            id="hackathon-title"
            className="hackathon-title hackathon-stage hackathon-stage--2"
          >
            December Online <span>Hackathon</span> 2026
          </h2>
          <p className="hackathon-subtitle hackathon-stage hackathon-stage--3">
            Build something crazy in 2 days. AI meets Cybersecurity.
          </p>

          <div className="hackathon-countdown-block hackathon-stage hackathon-stage--4">
            <p className="hackathon-countdown-label" aria-live="off">
              {countdown.label}
            </p>
            {!countdown.closed && (
              <div className="hackathon-countdown" aria-live="off">
                {countdown.values.map((value, index) => (
                  <CountdownCard
                    key={countdownUnits[index]}
                    label={countdownUnits[index]}
                    value={value}
                    isSeconds={index === 3}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="hackathon-register-wrap hackathon-stage hackathon-stage--5">
            <RegistrationButton closed={countdown.closed} active={active} />
          </div>
          <p className="hackathon-safety-note hackathon-stage hackathon-stage--6">
            Cybersecurity projects must be defensive only.
          </p>
        </div>

        <aside className="hackathon-side-column">
          <div className="hackathon-prize-chip hackathon-stage hackathon-stage--6">
            <p className="hackathon-prize-label">Grand Prize · Winner Takes All</p>
            <p className="hackathon-prize-amount">
              <span>₹10,000</span>
            </p>
            <p className="hackathon-prize-sponsor">
              Sponsored by{" "}
              <a
                href={SPONSOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={active ? undefined : -1}
              >
                Be4Breach
              </a>
            </p>
            <p className="hackathon-prize-extra">+ Digital Certificates for Top 10</p>
          </div>

          <div className="hackathon-partners-block hackathon-stage hackathon-stage--7">
            <p className="hackathon-section-label">Powered by</p>
            <div className="hackathon-partner-strip">
              <div className="hackathon-partner-card hackathon-partner-ai">
                <span className="hackathon-partner-tag">AI</span>
                <span className="hackathon-partner-brand">
                  <img src="/icons/fg.png" alt="" />
                  <strong>FutureGPT</strong>
                </span>
              </div>
              <span className="hackathon-partner-x" aria-hidden="true">×</span>
              <a
                className="hackathon-partner-card hackathon-partner-cyber"
                href={SPONSOR_URL}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={active ? undefined : -1}
              >
                <span className="hackathon-partner-tag">Cyber</span>
                <span className="hackathon-partner-brand">
                  <img
                    className="hackathon-partner-cyber-logo"
                    src="/be4breachloggo.png"
                    alt="Be4Breach logo"
                    loading="lazy"
                    width={84}
                    height={28}
                  />
                  <strong className="hackathon-partner-name">Be4Breach</strong>
                </span>
              </a>
            </div>
            <p className="hackathon-partner-summary">Two communities. One hackathon.</p>
          </div>

          <div className="hackathon-highlights hackathon-stage hackathon-stage--8">
            {highlightChips.map((highlight) => (
              <span className="hackathon-highlight-chip" key={highlight}>
                {highlight}
              </span>
            ))}
          </div>
        </aside>

        <HackathonTimeline timeline={timeline} active={active} />
      </div>
    </div>
  );
}
