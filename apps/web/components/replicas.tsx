"use client";

import { useEffect, useState } from "react";

type ReplicaProps = {
  active: boolean;
  reducedMotion: boolean;
};

const CHECK_ITEMS = ["Handphone", "Laptop", "Mouse", "Earphone"] as const;

const SUB_FRAMES = [
  { net: "Rp875.371", flow: "Rp0", inVal: "+Rp0" },
  { net: "Rp892.400", flow: "Rp17.029", inVal: "+Rp17.029" },
] as const;

function formatTimer(totalSec: number) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const mStr = mins < 10 ? `0${mins}` : String(mins);
  const sStr = secs < 10 ? `0${secs}` : String(secs);
  return `${mStr}:${sStr}`;
}

export function MiniFocusReplica({ active, reducedMotion }: ReplicaProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const id = window.setInterval(() => {
      setSeconds((prev) => (prev + 1) % 3600);
    }, 1000);
    return () => window.clearInterval(id);
  }, [active, reducedMotion]);

  return (
    <div className="replica" data-replica="minifocus">
      <div className="rf-rail">
        <span className="rf-rail-item is-active">
          <svg
            width="9"
            height="9"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <rect x="2" y="2" width="4.5" height="4.5" rx="1" />
            <rect x="9.5" y="2" width="4.5" height="4.5" rx="1" />
            <rect x="2" y="9.5" width="4.5" height="4.5" rx="1" />
            <rect x="9.5" y="9.5" width="4.5" height="4.5" rx="1" />
          </svg>
        </span>
        <span className="rf-rail-item">
          <svg
            width="9"
            height="9"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="2.5" y="2.5" width="11" height="11" rx="2.5" />
            <path d="M5.5 8l1.8 1.8 3.2-3.6" />
          </svg>
        </span>
        <span className="rf-rail-item">
          <svg
            width="9"
            height="9"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="2.5" y="3.5" width="11" height="10" rx="2" />
            <path d="M5.5 2v3M10.5 2v3M2.5 7h11" />
          </svg>
        </span>
        <span className="rf-rail-item">
          <svg
            width="9"
            height="9"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <circle cx="8" cy="8" r="2.5" />
            <path d="M8 2v1.6M8 12.4V14M2 8h1.6M12.4 8H14M3.8 3.8l1.1 1.1M11.1 11.1l1.1 1.1M12.2 3.8l-1.1 1.1M4.9 11.1l-1.1 1.1" />
          </svg>
        </span>
      </div>

      <div className="rf-top">
        <span className="rf-brand">
          <span className="rf-logo-badge">
            <svg
              width="10"
              height="10"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
            >
              <circle cx="8" cy="8" r="5.5" />
              <circle cx="8" cy="8" r="2.2" />
            </svg>
          </span>
          MiniFocus
        </span>
        <span className="rf-audio-pill">
          <svg
            width="8"
            height="8"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M6 12V4l7-1.5V10.5" />
            <circle cx="4.5" cy="12" r="1.5" />
            <circle cx="11.5" cy="10.5" r="1.5" />
          </svg>
          Lofi-Beats
        </span>
      </div>

      <div className="rf-center">
        <span className="rf-mode">
          <span className="rf-mode-dot" />
          FLOW
        </span>
        <span className="rf-timer app-num">{formatTimer(seconds)}</span>
        <div className="rf-controls">
          <span className="rf-btn-sm">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M3 8a5 5 0 1 0 1.4-3.5L3 6" />
              <path d="M3 2.8V6h3.2" />
            </svg>
          </span>
          <span className="rf-btn-sm">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M8 2.8l5.4 9.7H2.6L8 2.8z" />
              <path d="M8 6.8v2.6M8 11v.2" />
            </svg>
          </span>
          <span className="rf-btn-play">
            <svg width="11" height="11" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5 3.4l8 4.6-8 4.6V3.4z" />
            </svg>
          </span>
          <span className="rf-btn-sm">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="8" cy="8" r="5.2" />
              <path d="M5.7 8l1.6 1.6 3-3.2" />
            </svg>
          </span>
          <span className="rf-btn-sm">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M3 6V3h3M10 3h3v3M13 10v3h-3M6 13H3v-3" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
}

export function MiniCheckReplica({ active, reducedMotion }: ReplicaProps) {
  const [state, setState] = useState({ count: 0, hold: false });

  useEffect(() => {
    if (!active || reducedMotion) return;
    const id = window.setInterval(() => {
      setState((prev) => {
        if (prev.count < CHECK_ITEMS.length) {
          const next = prev.count + 1;
          return { count: next, hold: next === CHECK_ITEMS.length };
        }
        if (prev.hold) {
          return { count: CHECK_ITEMS.length, hold: false };
        }
        return { count: 0, hold: false };
      });
    }, 1500);
    return () => window.clearInterval(id);
  }, [active, reducedMotion]);

  const pct = Math.round((state.count / CHECK_ITEMS.length) * 100);

  return (
    <div className="replica" data-replica="minicheck">
      <div className="rc-shell">
        <div className="rc-top">
          <span className="rc-brand">
            <span className="rc-bag-badge">
              <svg
                width="8"
                height="8"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3.5 6h9l-.8 7.5H4.3L3.5 6z" />
                <path d="M6 6V4.5a2 2 0 0 1 4 0V6" />
              </svg>
            </span>
            MINICHECK
          </span>
          <span className="rc-utils">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="8" cy="8" r="5.5" />
              <path d="M8 7.5v3.5M8 5.2v.2" />
            </svg>
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="8" cy="8" r="3" />
              <path d="M8 2v1.3M8 12.7V14M2 8h1.3M12.7 8H14" />
            </svg>
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3" y="3" width="10" height="10" rx="1.5" />
              <path d="M3 11l10-8" />
            </svg>
          </span>
        </div>

        <div className="rc-grid">
          <div className="rc-left">
            <div className="rc-card">
              <div className="rc-kicker-row">
                <span className="rc-kicker">PROGRESS</span>
                <span className="rc-pct app-num">{pct}%</span>
              </div>
              <span className="rc-headline">Let&apos;s double-check</span>
              <span className="rc-bar">
                <span className="rc-bar-fill" style={{ width: `${pct}%` }} />
              </span>
            </div>

            <div className="rc-card">
              <span className="rc-kicker">DESTINATIONS</span>
              <div className="rc-dest-active">
                <span>Campus</span>
                <span className="rc-dest-meta">
                  <span className="rc-dest-dot" />
                  06:00
                </span>
              </div>
              <div className="rc-dest-btn">SMART PRESETS</div>
              <div className="rc-dest-btn">+ NEW DESTINATION</div>
            </div>
          </div>

          <div className="rc-right">
            <div className="rc-strip">
              <span className="rc-strip-title">Campus</span>
              <span className="rc-tabs">
                <span className="rc-tab is-active">All</span>
                <span className="rc-tab">Missing</span>
                <span className="rc-tab">Packed</span>
              </span>
            </div>

            <div className="rc-add-row">
              <span className="rc-add-placeholder">Add item...</span>
              <span className="rc-add-btn">+ ADD</span>
            </div>

            <div className="rc-items">
              {CHECK_ITEMS.map((label, idx) => (
                <div
                  key={label}
                  className={idx < state.count ? "rc-item is-done" : "rc-item"}
                >
                  <span className="rc-grip">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="rc-check">
                    <svg
                      width="6"
                      height="6"
                      viewBox="0 0 12 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M2.2 6.2l2.5 2.5 5-5.2" />
                    </svg>
                  </span>
                  <span className="rc-item-label">{label}</span>
                  <span className="rc-item-dot" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rc-dock">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      </div>
    </div>
  );
}

export function MiniSubReplica({ active, reducedMotion }: ReplicaProps) {
  const [state, setState] = useState({ slot: 0, step: 0 });

  useEffect(() => {
    if (!active || reducedMotion) return;
    const id = window.setInterval(() => {
      setState((prev) => {
        const nextSlot = (prev.slot + 1) % 4;
        const nextStep =
          nextSlot === 0 || nextSlot === 2
            ? (prev.step + 1) % SUB_FRAMES.length
            : prev.step;
        return { slot: nextSlot, step: nextStep };
      });
    }, 1600);
    return () => window.clearInterval(id);
  }, [active, reducedMotion]);

  const frame = SUB_FRAMES[state.step] ?? SUB_FRAMES[0];

  return (
    <div className="replica" data-replica="minisub">
      <div className="rs-shell">
        <div className="rs-top">
          <span className="rs-brand">
            <span className="rs-badge">
              <svg
                width="8"
                height="8"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="2.5" y="4" width="11" height="8.5" rx="2" />
                <path d="M2.5 7.5h11" />
              </svg>
            </span>
            MiniSub
          </span>
          <span className="rs-search">
            <svg
              width="7"
              height="7"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="7" cy="7" r="4.5" />
              <path d="M10.5 10.5L14 14" />
            </svg>
            Search...
          </span>
        </div>

        <span className="rs-kicker">DECEMBER 2026</span>
        <span className="rs-title">Overview</span>

        <div className="rs-row-top">
          <div className="rs-card">
            <div className="rs-card-head">
              <span className="rs-card-kicker">NET WORTH</span>
              <span className="rs-chip">IDR</span>
            </div>
            <span className="rs-networth app-num">{frame.net}</span>
            <div className="rs-baseline">
              <span className="rs-base-col">
                <span className="rs-base-lbl">IN</span>
                <span className="rs-base-val app-num">{frame.inVal}</span>
              </span>
              <span className="rs-base-col">
                <span className="rs-base-lbl">OUT</span>
                <span className="rs-base-val app-num">-Rp0</span>
              </span>
              <span className="rs-base-col">
                <span className="rs-base-lbl">KEPT</span>
                <span className="rs-base-val app-num">{frame.flow}</span>
              </span>
            </div>
          </div>

          <div className="rs-card">
            <div>
              <span
                className="rs-card-kicker"
                style={{ display: "block", marginBottom: "2px" }}
              >
                CASH FLOW
              </span>
              <span className="rs-flow-sub" style={{ display: "block" }}>
                December 2026
              </span>
            </div>
            <div className="rs-flow-bottom">
              <span className="rs-flow-val app-num">{frame.flow}</span>
              <span className="rs-cap-pill">Set a cap</span>
            </div>
          </div>
        </div>

        <div className="rs-strip">
          <div className={state.slot === 0 ? "rs-mini is-lit" : "rs-mini"}>
            <span className="rs-mini-lbl">IN</span>
            <span className="rs-mini-val app-num">{frame.inVal}</span>
          </div>
          <div className={state.slot === 1 ? "rs-mini is-lit" : "rs-mini"}>
            <span className="rs-mini-lbl">OUT</span>
            <span className="rs-mini-val app-num">-Rp0</span>
          </div>
          <div className={state.slot === 2 ? "rs-mini is-lit" : "rs-mini"}>
            <span className="rs-mini-lbl">FIXED</span>
            <span className="rs-mini-val app-num">Rp0</span>
          </div>
          <div className={state.slot === 3 ? "rs-mini is-lit" : "rs-mini"}>
            <span className="rs-mini-lbl">NEXT</span>
            <span className="rs-mini-val app-num">Jun 26</span>
          </div>
        </div>

        <div className="rs-dock">
          <svg
            width="8"
            height="8"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M2.5 7L8 2.5 13.5 7v6.5h-4V9.5h-3v4h-4V7z" />
          </svg>
          <svg
            width="8"
            height="8"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <rect x="2.5" y="4" width="11" height="8.5" rx="1.8" />
            <path d="M2.5 7.5h11" />
          </svg>
          <span className="rs-plus">
            <svg
              width="9"
              height="9"
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M8 3v10M3 8h10" />
            </svg>
          </span>
          <svg
            width="8"
            height="8"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M3 6h10M10.5 3.5L13 6l-2.5 2.5M13 10H3M5.5 7.5L3 10l2.5 2.5" />
          </svg>
          <svg
            width="8"
            height="8"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
          >
            <path d="M3 13V8M8 13V4M13 13V6" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function MiniMemoReplica({ active, reducedMotion }: ReplicaProps) {
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    if (!active || reducedMotion) return;
    const id = window.setInterval(() => {
      setChecked((prev) => !prev);
    }, 2100);
    return () => window.clearInterval(id);
  }, [active, reducedMotion]);

  return (
    <div className="replica" data-replica="minimemo">
      <div className="rm-shell">
        <div className="rm-top">
          <span className="rm-crumb">
            2026 / December / <strong>19</strong>
          </span>
          <span className="rm-actions">
            <span className="rm-seg">
              <span className="is-active">Notes</span>
              <span>Tasks</span>
            </span>
            <span className="rm-export">Export</span>
          </span>
        </div>

        <div className="rm-body">
          <div className="rm-rail">
            <span className="rm-spine" />
            <span className="rm-tick is-active is-pulse">
              10am
              <span className="rm-dot" />
            </span>
            <span className="rm-tick">
              11am
              <span className="rm-dot" />
            </span>
            <span className="rm-tick">
              12pm
              <span className="rm-dot" />
            </span>
            <span className="rm-tick">
              1pm
              <span className="rm-dot" />
            </span>
            <span className="rm-tick">
              2pm
              <span className="rm-dot" />
            </span>
            <span className="rm-tick is-active">
              3pm
              <span className="rm-dot" />
            </span>
          </div>

          <div className="rm-entries">
            <div className="rm-card">
              <span className="rm-card-title">Morning studio walkthrough</span>
              <span className="rm-task is-done">
                <span className="rm-box">
                  <svg
                    width="5"
                    height="5"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M2 6.2l2.6 2.6 5.2-5.4" />
                  </svg>
                </span>
                <span>Check matte card contrast at 390px</span>
              </span>
              <span className={checked ? "rm-task is-done" : "rm-task"}>
                <span className="rm-box">
                  <svg
                    width="5"
                    height="5"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M2 6.2l2.6 2.6 5.2-5.4" />
                  </svg>
                </span>
                <span>Trim redundant header spacing</span>
              </span>
            </div>

            <div className="rm-card">
              <span className="rm-card-title">
                Quiet afternoon walk by the river.
              </span>
              <span className="rm-task is-done">
                <span className="rm-box">
                  <svg
                    width="5"
                    height="5"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M2 6.2l2.6 2.6 5.2-5.4" />
                  </svg>
                </span>
                <span>Pick up film roll from lab</span>
              </span>
              <span className="rm-task">
                <span className="rm-box">
                  <svg
                    width="5"
                    height="5"
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M2 6.2l2.6 2.6 5.2-5.4" />
                  </svg>
                </span>
                <span>Export December archive</span>
              </span>
              <div className="rm-photo">
                <span className="rm-plane-a" />
                <span className="rm-plane-b" />
                <span className="rm-block" />
                <span className="rm-sweep" />
              </div>
            </div>
          </div>
        </div>

        <span className="rm-fab">
          <svg
            width="10"
            height="10"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M8 3v10M3 8h10" />
          </svg>
        </span>
      </div>
    </div>
  );
}
