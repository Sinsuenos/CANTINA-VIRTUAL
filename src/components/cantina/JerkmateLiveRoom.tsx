'use client';

import Script from 'next/script';

const CAM_WIDGET_SRC =
  'https://crxcra.com/cams-widget-ext/script?landing_id=%7Boffer_url_id%7D&genders=f&ages=gc_20_29&ethnicities=hispanic&providers=streamate&skin=2&containerAlignment=center&cols=3&rows=5&number=15&background=transparent&useFeed=1&animateFeed=1&smoothAnimation=1&ratio=0.75&verticalSpace=10px&horizontalSpace=10px&colorFilter=%231234f0&colorFilterStrength=0.12&cardsBorderTop=3px&cardsBorderRight=3px&cardsBorderBottom=3px&cardsBorderLeft=3px&cardsBorderColor=%23d714f5&AuxiliaryCSS=%0A&lang=auto&token=02417850-061d-11f2-b5c9-454090ed6cba&api_key=e29cea47e1b6b1c7c87f1102694938c38603a89a0edb2604801197177e1dc291';

export function JerkmateLiveRoom() {
  return (
    <section className="jerkmate-live-room" aria-label="Jerkmate Live">
      <div className="jerkmate-live-heading">
        <p className="jerkmate-live-eyebrow">CANTINA VIRTUAL · LIVE</p>
        <h2>JERKMATE LIVE</h2>
        <p>Live rooms. Real-time action. Step inside.</p>
      </div>
      <div className="jerkmate-live-widget" aria-label="Live cam listings">
        <Script src={CAM_WIDGET_SRC} strategy="afterInteractive" />
      </div>
    </section>
  );
}
