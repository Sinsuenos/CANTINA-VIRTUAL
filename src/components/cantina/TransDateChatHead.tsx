'use client';

import { useEffect } from 'react';

const CHAT_HEAD_SCRIPT_ID = 'crakrevenue-transdate-chat-head';
const AFFILIATE_URL = 'https://t.datsk9.com/413627/6497?aff_sub=Cantina+&source=X&aff_sub5=SF_006OG000004lmDN';

export function TransDateChatHead() {
  useEffect(() => {
    if (document.getElementById(CHAT_HEAD_SCRIPT_ID)) return;

    const script = document.createElement('script');
    script.id = CHAT_HEAD_SCRIPT_ID;
    script.defer = true;

    const widgetUrl = new URL('https://crxcra.com/cams-widget-ext/im_jerky');
    widgetUrl.searchParams.set('lang', 'en');
    widgetUrl.searchParams.set('mode', 'prerecorded');
    widgetUrl.searchParams.set('outlinkUrl', AFFILIATE_URL);
    widgetUrl.searchParams.set('aff_sub4', 'AT_0018');
    script.src = widgetUrl.toString();

    document.body.appendChild(script);

    return () => {
      // The provider owns any UI it injects; remove only our loader element.
      script.remove();
    };
  }, []);

  return null;
}
