"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import "./higgsfield-hero.css";

const VIDEO_URL = "/hero/hero-scrub.mp4";
const POSTER_URL = "/hero/hero-poster.jpg";
const ENDING_STILL_URL = "/hero/hero-ending.jpg";
const VIDEO_BYTES = 3659801;

const GATES = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)",
];

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
  downlink?: number;
}

/**
 * Detects slow / metered connections (Data Saver, 2G, 3G, or <1.5 Mbps tethered
 * hotspots common on mobile data networks across Africa) so laptops on slow links
 * skip the 3.66 MB MP4 and smoothly crossfade lightweight still frames instead.
 */
function shouldSkipHeavyVideoForNetwork(): boolean {
  if (typeof navigator === "undefined") return false;
  const conn = (
    navigator as Navigator & { connection?: NetworkInformationLike }
  ).connection;
  if (!conn) return false;
  if (conn.saveData) return true;
  if (conn.effectiveType === "slow-2g" || conn.effectiveType === "2g") {
    return true;
  }
  if (typeof conn.downlink === "number" && conn.downlink > 0 && conn.downlink < 0.6) {
    return true;
  }
  return false;
}

function createSeededRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function SplitHeadline({
  as: Tag,
  text,
  fx,
  seedIndex,
}: {
  as: "h1" | "h2";
  text: string;
  fx: "blur" | "part" | "rise";
  seedIndex: number;
}) {
  const wordsMeta = useMemo(() => {
    const r = createSeededRng(17 + seedIndex * 31);
    const words = text.trim().split(" ");
    const buildLayer = () =>
      words.map((word, i) => {
        const style: React.CSSProperties = {};
        if (fx === "rise") {
          (style as Record<string, string>)["--th"] = (
            (i / words.length) * 0.55 +
            r() * 0.04
          ).toFixed(3);
        } else if (fx === "part") {
          const half = i < words.length / 2 ? -1 : 1;
          (style as Record<string, string>)["--jx"] =
            (half * (40 + r() * 30)).toFixed(1) + "px";
        }
        return { word, style };
      });

    if (fx === "blur") {
      return { soft: buildLayer(), sharp: buildLayer(), single: null };
    }
    return { soft: null, sharp: null, single: buildLayer() };
  }, [text, fx, seedIndex]);

  const renderWords = (
    items: { word: string; style: React.CSSProperties }[],
    className?: string,
    ariaHidden?: boolean
  ) => (
    <span className={className} aria-hidden={ariaHidden ? "true" : undefined}>
      {items.map((item, idx) => (
        <React.Fragment key={idx}>
          <span className="w" style={item.style}>
            {item.word}
          </span>
          {idx < items.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );

  return (
    <Tag className="higgs-split">
      <span className="higgs-sr">{text}</span>
      {fx === "blur" && wordsMeta.soft && wordsMeta.sharp ? (
        <span className="higgs-fx-blur" aria-hidden="true">
          {renderWords(wordsMeta.soft, "soft")}
          {renderWords(wordsMeta.sharp, "sharp")}
        </span>
      ) : wordsMeta.single ? (
        renderWords(wordsMeta.single, `higgs-fx-${fx}`, true)
      ) : null}
    </Tag>
  );
}

export interface HiggsfieldHeroCopy {
  kicker?: string;
  b1Title?: string;
  b1Sub?: string;
  b2Title?: string;
  b2Sub?: string;
  b3Title?: string;
  b3Sub?: string;
  mobileSub?: string;
  cta1?: string;
  cta2?: string;
}

export function HiggsfieldScrollHero({ copy }: { copy?: HiggsfieldHeroCopy }) {
  const kicker =
    copy?.kicker !== undefined ? copy.kicker : "Strategy for African SMEs";
  const b1Title = copy?.b1Title || "Big decisions feel foggy.";
  const b1Sub =
    copy?.b1Sub !== undefined
      ? copy.b1Sub
      : "Rising costs. A naira that will not sit still. Too many paths and no clear answer.";
  const b2Title = copy?.b2Title || "We clear the way.";
  const b2Sub =
    copy?.b2Sub !== undefined
      ? copy.b2Sub
      : "Calm, expert guidance through the choices that shape your business.";
  const b3Title =
    copy?.b3Title || "One clear path to a stronger bottom line.";
  const b3Sub =
    copy?.b3Sub !== undefined
      ? copy.b3Sub
      : "Lower costs, healthier margins, and room to grow across Africa.";
  const mobileSub =
    copy?.mobileSub !== undefined
      ? copy.mobileSub
      : "Eliette helps small and medium businesses across Africa cut costs, protect margins, and make big decisions with calm, expert guidance.";
  const cta1 = copy?.cta1 || "Book a free consultation";
  const cta2 = copy?.cta2 || "Explore our divisions";
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const posterRef = useRef<HTMLDivElement>(null);
  const endingFallbackRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const band1Ref = useRef<HTMLDivElement>(null);
  const band2Ref = useRef<HTMLDivElement>(null);
  const band3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const posterLayer = posterRef.current;
    const endingFallback = endingFallbackRef.current;
    const ring = ringRef.current;
    const b1 = band1Ref.current;
    const b2 = band2Ref.current;
    const b3 = band3Ref.current;

    if (
      !hero ||
      !stage ||
      !video ||
      !posterLayer ||
      !endingFallback ||
      !ring ||
      !b1 ||
      !b2 ||
      !b3
    ) {
      return;
    }

    const clamp = (v: number, lo: number, hi: number) =>
      Math.min(hi, Math.max(lo, v));
    const smoothstep = (p: number, e0: number, e1: number) => {
      const t = clamp((p - e0) / (e1 - e0), 0, 1);
      return t * t * (3 - 2 * t);
    };

    const bands = [
      {
        el: b1,
        a: 0,
        b: 0.3,
        ramp: null as number | null,
        first: true,
        last: false,
        op: -1,
        k: -1,
        on: null as boolean | null,
      },
      {
        el: b2,
        a: 0.36,
        b: 0.64,
        ramp: null as number | null,
        first: false,
        last: false,
        op: -1,
        k: -1,
        on: null as boolean | null,
      },
      {
        el: b3,
        a: 0.72,
        b: 1,
        ramp: 0.06,
        first: false,
        last: true,
        op: -1,
        k: -1,
        on: null as boolean | null,
      },
    ];

    function heroProgress() {
      if (!hero) return 0;
      const r = hero.getBoundingClientRect();
      const range = hero.offsetHeight - window.innerHeight;
      return range > 0 ? clamp(-r.top / range, 0, 1) : 0;
    }

    let seekBusy = false;
    let pendingTime: number | null = null;
    let objectUrl: string | null = null;
    let fetchAbort: AbortController | null = null;
    let unmounted = false;
    let liteStillMode = false;
    let endingStillLoaded = false;

    function enableStillCrossfadeFallback() {
      liteStillMode = true;
      stage?.classList.add("lite-network");
    }

    function failVideo() {
      stage?.classList.add("video-failed");
      enableStillCrossfadeFallback();
    }

    function requestSeek(t: number) {
      if (!video || !video.duration || !isFinite(video.duration)) return;
      const targetTime = clamp(t, 0, video.duration - 0.04);
      if (seekBusy) {
        pendingTime = targetTime;
        return;
      }
      if (Math.abs(video.currentTime - targetTime) < 0.01) return;
      seekBusy = true;
      video.currentTime = targetTime;
    }

    const handleSeeked = () => {
      seekBusy = false;
      if (pendingTime !== null) {
        const t = pendingTime;
        pendingTime = null;
        requestSeek(t);
      }
    };

    const handleVideoError = () => {
      seekBusy = false;
      pendingTime = null;
      failVideo();
    };

    video.addEventListener("seeked", handleSeeked);
    video.addEventListener("error", handleVideoError);

    const loadStart = performance.now();
    let loadK = 0;

    function updateCaptions(p: number) {
      if (!stage) return;
      loadK = clamp((performance.now() - loadStart - 250) / 1100, 0, 1);

      // In Data-Saver / 3G still-frame mode, crossfade smoothly to ending river frame on scroll
      if (liteStillMode && endingFallback) {
        if (!endingStillLoaded && p > 0.04) {
          endingStillLoaded = true;
          endingFallback.style.backgroundImage = `url('${ENDING_STILL_URL}')`;
        }
        endingFallback.style.opacity = smoothstep(p, 0.15, 0.78).toFixed(3);
      }

      for (const b of bands) {
        const f = Math.min(0.02, (b.b - b.a) / 3);
        const inE = b.first ? 1 : smoothstep(p, b.a, b.a + f);
        const outE = b.last ? 1 : 1 - smoothstep(p, b.b - f, b.b);
        let op =
          (p < b.a - 0.0001 && !b.first) || (p > b.b && !b.last)
            ? 0
            : inE * outE;
        let k = clamp(
          (p - b.a) / (b.ramp || Math.min(0.025, (b.b - b.a) * 0.35)),
          0,
          1
        );
        if (b.first) {
          k = Math.max(k, loadK);
          op = op * Math.min(1, 0.15 + loadK);
        }
        op = Math.round(op * 1000) / 1000;
        if (Math.abs(op - b.op) > 0.002) {
          b.op = op;
          b.el.style.opacity = String(op);
          if (b.last) {
            stage.style.setProperty(
              "--veil",
              (op * (0.4 + 0.6 * Math.max(0, b.k))).toFixed(3)
            );
          }
        }
        if (
          Math.abs(k - b.k) > 0.008 ||
          (k === 1 && b.k !== 1) ||
          (k === 0 && b.k !== 0)
        ) {
          b.k = k;
          b.el.style.setProperty("--k", k.toFixed(3));
          if (b.last) {
            stage.style.setProperty(
              "--veil",
              (op * (0.4 + 0.6 * k)).toFixed(3)
            );
            b.el.style.setProperty(
              "--ks",
              clamp((k - 0.62) * 4, 0, 1).toFixed(3)
            );
            b.el.style.setProperty(
              "--kb",
              clamp((k - 0.76) * 5, 0, 1).toFixed(3)
            );
          }
        }
        const on = op > 0.5;
        if (on !== b.on) {
          b.on = on;
          b.el.classList.toggle("on", on);
        }
      }
    }

    let target = 0;
    let shown = 0;
    let rafId: number | null = null;
    let lastTick = 0;
    let heroOnScreen = true;
    let scrubOn = false;
    let scrolledFlag: boolean | null = null;

    function tick(now: number) {
      if (unmounted) return;
      const dt = Math.min(100, now - (lastTick || now));
      lastTick = now;
      const k = 0.14;
      shown += (target - shown) * (1 - Math.pow(1 - k, dt / 16.667));
      const settledLoad = loadK >= 1;
      if (Math.abs(target - shown) < 0.0005 && settledLoad) {
        shown = target;
        rafId = null;
        lastTick = 0;
      } else {
        rafId = requestAnimationFrame(tick);
      }
      if (!liteStillMode && video && video.duration) {
        requestSeek(shown * video.duration);
      }
      updateCaptions(shown);
    }

    function onScroll() {
      if (!hero) return;
      target = heroProgress();
      const sc = target > 0.02;
      if (sc !== scrolledFlag) {
        scrolledFlag = sc;
        hero.classList.toggle("scrolled", sc);
      }
      if (rafId === null && heroOnScreen && scrubOn) {
        rafId = requestAnimationFrame(tick);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      heroOnScreen = entries[0]?.isIntersecting ?? true;
      if (heroOnScreen) onScroll();
    });
    observer.observe(hero);

    let heroInit = false;
    async function loadHeroBlob() {
      // Generous 45s per-chunk watchdog tolerates variable African 4G latency spikes
      fetchAbort = new AbortController();
      let watchdog = setTimeout(() => fetchAbort?.abort(), 45000);
      try {
        const res = await fetch(VIDEO_URL, { signal: fetchAbort.signal });
        if (!res.ok || !res.body) throw new Error("fetch");
        const total = Number(res.headers.get("Content-Length")) || VIDEO_BYTES;
        const reader = res.body.getReader();
        const chunks: BlobPart[] = [];
        let got = 0;
        let lastRing = 0;

        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          if (unmounted) return;
          clearTimeout(watchdog);
          watchdog = setTimeout(() => fetchAbort?.abort(), 45000);
          chunks.push(value);
          got += value.length;
          const frac = Math.min(1, got / total);
          const now = performance.now();
          if (now - lastRing > 100 || frac === 1) {
            lastRing = now;
            ring?.style.setProperty(
              "--ld",
              String(Math.round(126 * (1 - frac)))
            );
          }
        }
        clearTimeout(watchdog);
        if (unmounted || !video || !stage) return;
        ring?.style.setProperty("--ld", "0");
        objectUrl = URL.createObjectURL(new Blob(chunks, { type: "video/mp4" }));
        video.src = objectUrl;
        video.load();
        video.addEventListener(
          "loadeddata",
          () => {
            if (unmounted) return;
            requestSeek(heroProgress() * video.duration);
            stage.classList.add("video-ready");
            onScroll();
          },
          { once: true }
        );
      } catch {
        clearTimeout(watchdog);
        if (!unmounted) failVideo();
      }
    }

    function initHeroOnce() {
      if (heroInit || !posterLayer) return;
      heroInit = true;
      posterLayer.style.backgroundImage = `url('${POSTER_URL}')`;

      if (shouldSkipHeavyVideoForNetwork()) {
        enableStillCrossfadeFallback();
        return;
      }

      let started = false;
      const start = () => {
        if (started || unmounted) return;
        started = true;
        // Yield briefly after poster decode so navigation/hydration never competes for bandwidth
        setTimeout(() => {
          if (!unmounted) loadHeroBlob();
        }, 250);
      };
      const img = new Image();
      img.onload = start;
      img.onerror = start;
      img.src = POSTER_URL;
      setTimeout(start, 4000);
    }

    function enableScrub() {
      if (scrubOn) return;
      scrubOn = true;
      initHeroOnce();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      bands.forEach((b) => {
        b.op = -1;
        b.k = -1;
        b.on = null;
      });
      target = shown = heroProgress();
      updateCaptions(shown);
      if (rafId === null) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function disableScrub() {
      if (!scrubOn) return;
      scrubOn = false;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const mqls = GATES.map((q) => window.matchMedia(q));
    function applyHeroMode() {
      if (mqls.some((m) => m.matches)) {
        disableScrub();
      } else {
        enableScrub();
      }
    }
    mqls.forEach((m) => m.addEventListener("change", applyHeroMode));
    applyHeroMode();

    return () => {
      unmounted = true;
      disableScrub();
      observer.disconnect();
      mqls.forEach((m) => m.removeEventListener("change", applyHeroMode));
      video.removeEventListener("seeked", handleSeeked);
      video.removeEventListener("error", handleVideoError);
      fetchAbort?.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      aria-label="Introduction"
      className="higgs-hero"
    >
      <div ref={stageRef} className="higgs-stage">
        <div ref={posterRef} className="higgs-poster" aria-hidden="true" />
        <div
          ref={endingFallbackRef}
          className="higgs-ending-fallback"
          aria-hidden="true"
        />
        <video
          ref={videoRef}
          preload="none"
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="higgs-scrim" aria-hidden="true" />
        <div className="higgs-veil" aria-hidden="true" />

        <div ref={band1Ref} className="higgs-band higgs-band-1">
          {kicker && <p className="higgs-kicker higgs-chip">{kicker}</p>}
          <SplitHeadline
            as="h1"
            text={b1Title}
            fx="blur"
            seedIndex={0}
          />
          {b1Sub && <p className="higgs-sub">{b1Sub}</p>}
        </div>

        <div ref={band2Ref} className="higgs-band higgs-band-2">
          <SplitHeadline
            as="h2"
            text={b2Title}
            fx="part"
            seedIndex={1}
          />
          {b2Sub && <p className="higgs-sub">{b2Sub}</p>}
        </div>

        <div ref={band3Ref} className="higgs-band higgs-band-3">
          <SplitHeadline
            as="h2"
            text={b3Title}
            fx="rise"
            seedIndex={2}
          />
          {b3Sub && <p className="higgs-sub higgs-stage-sub">{b3Sub}</p>}
          <div className="higgs-row higgs-stage-cta">
            <Link className="higgs-btn higgs-btn-gold" href="/contact">
              {cta1}
            </Link>
            <a className="higgs-btn higgs-btn-ghost" href="#corporate-hero">
              {cta2}
            </a>
          </div>
        </div>

        <svg
          ref={ringRef}
          className="higgs-ring"
          viewBox="0 0 48 48"
          aria-hidden="true"
        >
          <circle
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="3"
          />
          <circle
            className="higgs-ring-fill"
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeDasharray="126"
            strokeLinecap="round"
          />
        </svg>
        <p className="higgs-cue higgs-chip" aria-hidden="true">
          Scroll
        </p>
      </div>

      {/* Static hero for phones, tablets in portrait, and reduced motion */}
      <div className="higgs-static-hero">
        <div className="higgs-static-copy">
          {kicker && <p className="higgs-kicker higgs-chip">{kicker}</p>}
          <h1>{b3Title}</h1>
          {mobileSub && <p className="higgs-sub">{mobileSub}</p>}
          <div className="higgs-row">
            <Link className="higgs-btn higgs-btn-gold" href="/contact">
              {cta1}
            </Link>
            <a className="higgs-btn higgs-btn-ghost" href="#corporate-hero">
              {cta2}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
