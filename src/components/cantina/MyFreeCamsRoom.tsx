'use client';

import { useEffect, useRef } from 'react';

/*
 * MyFreeCams live feed room.
 * The provider's feed is refreshed by its own embed; we load the supplied
 * script once on mount and remove it on unmount.
 */
const FEED_SCRIPT_ID = 'cantina-myfreecams-live-feed';
const FEED_SCRIPT_SRC = 'https://crxcra.com/cams-widget-ext/script?landing_id=%7Boffer_url_id%7D&genders=f&ages=gc_20_29&ethnicities=hispanic&providers=streamate&skin=1&containerAlignment=center&cols=4&rows=4&number=16&background=transparent&useFeed=1&animateFeed=1&smoothAnimation=1&ratio=0.75&verticalSpace=10px&horizontalSpace=10px&colorFilter=0&colorFilterStrength=0&cardsBorderTop=3px&cardsBorderRight=3px&cardsBorderBottom=3px&cardsBorderLeft=3px&cardsBorderColor=%23eef414&AuxiliaryCSS=%0A&lang=auto&token=70359c10-0618-11f2-a939-2933183ca79c&api_key=e29cea47e1b6b1c7c87f1102694938c38603a89a0edb2604801197177e1dc291';

export function MyFreeCamsRoom() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || document.getElementById(FEED_SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = FEED_SCRIPT_ID;
    script.async = true;
    script.src = FEED_SCRIPT_SRC;
    mount.appendChild(script);

    return () => {
      script.remove();
      mount.replaceChildren();
    };
  }, []);

  return (
    <section className="myfreecams-room" aria-labelledby="myfreecams-title">
      <div className="myfreecams-room-glow" aria-hidden="true" />
      <header className="myfreecams-room-header">
        <p className="myfreecams-eyebrow">CANTINA VIRTUAL · LIVE</p>
        <h1 id="myfreecams-title">MY FREE CAMS</h1>
        <div className="myfreecams-rule" />
        <p>Live rooms. Always changing.</p>
      </header>
      <div className="myfreecams-feed-frame">
        <div ref={mountRef} className="myfreecams-feed-mount" />
      </div>
      <p className="myfreecams-disclaimer">Live feed supplied by the streaming provider. Availability and content may change.</p>
    </section>
  );
}
