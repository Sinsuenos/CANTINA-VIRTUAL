'use client';

import { useEffect, useRef } from 'react';

const CAM_WIDGET_SRC =
  'https://crxcra.com/cams-widget-ext/script?landing_id=%7Boffer_url_id%7D&genders=f&ages=gc_20_29&ethnicities=hispanic&providers=streammate&skin=2&containerAlignment=center&iframeHeight=250px&iframeWidth=250px&cols=3&rows=7&number=21&background=transparent&useFeed=1&animateFeed=1&smoothAnimation=1&ratio=0.75&verticalSpace=10px&horizontalSpace=10px&colorFilter=%231234f0&colorFilterStrength=0.12&cardsBorderTop=2px&cardsBorderRight=2px&cardsBorderBottom=2px&cardsBorderLeft=2px&cardsBorderColor=%23d714f5&AuxiliaryCSS=%0A&lang=auto&token=00a22df0-0622-11f2-9fb7-ab2c1320f9b3&api_key=e29cea47e1b6b1c7c87f1102694938c38603a89a0edb2601197177e1dc291';

function JerkmateMascot() {
  return (
    <div className="jerkmate-mascot" role="img" aria-label="Friendly Jerkmate robot mascot in aqua and pink">
      <svg viewBox="0 0 240 150" aria-hidden="true">
        <defs>
          <linearGradient id="jerkmate-shell" x1="0" x2="1">
            <stop offset="0%" stopColor="#97f0ff" />
            <stop offset="49.5%" stopColor="#97f0ff" />
            <stop offset="50.5%" stopColor="#ff76a7" />
            <stop offset="100%" stopColor="#ff76a7" />
          </linearGradient>
        </defs>
        <rect x="8" y="48" width="25" height="48" rx="12" fill="#97f0ff" />
        <rect x="207" y="48" width="25" height="48" rx="12" fill="#ff76a7" />
        <rect x="22" y="12" width="196" height="126" rx="46" fill="url(#jerkmate-shell)" />
        <rect x="39" y="27" width="162" height="96" rx="35" fill="#221f70" stroke="#fff" strokeWidth="5" />
        <circle cx="87" cy="72" r="17" fill="none" stroke="#dffaff" strokeWidth="5" />
        <circle cx="153" cy="72" r="17" fill="none" stroke="#dffaff" strokeWidth="5" />
        <circle cx="91" cy="68" r="5" fill="#fff" />
        <circle cx="157" cy="68" r="5" fill="#fff" />
        <path d="M108 91 Q120 101 132 91" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <path d="M120 7v8" stroke="#ff76a7" strokeWidth="6" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function JerkmateLiveRoom() {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = widgetRef.current;
    if (!container) return;

    // Load the provider script inside its own mount point. The provider uses
    // document.currentScript.parentElement to place the camera grid; Next.js
    // Script hoists scripts and breaks that placement contract.
    const script = document.createElement('script');
    script.src = CAM_WIDGET_SRC;
    script.async = true;
    container.appendChild(script);

    return () => {
      script.remove();
      container.querySelectorAll('iframe').forEach((frame) => frame.remove());
    };
  }, []);

  return (
    <section className="jerkmate-live-room" aria-label="Jerkmate Live">
      <div className="jerkmate-live-heading">
        <h2><span className="jerkmate-word-jerk">JERK</span><span className="jerkmate-word-mate">MATE</span></h2>
        <JerkmateMascot />
      </div>
      <section className="jerkmate-featured-reserve" aria-label="Featured model space">
        <span>FEATURED MODEL</span>
      </section>
      <div className="jerkmate-live-widget" aria-label="Live cam listings">
        <Script src={CAM_WIDGET_SRC} strategy="afterInteractive" />
      </div>
    </section>
  );
}
