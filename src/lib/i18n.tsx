'use client';

import { createContext, useContext } from 'react';

/* ═══════════════════════════════════════════════════════════════
   CANTINA VIRTUAL — i18n
   Single source of truth for all translatable strings.
   Context makes lang available globally without prop drilling.
   ═══════════════════════════════════════════════════════════════ */

export type Lang = 'en' | 'es';

export const T: Record<Lang, Record<string, string>> = {
  en: {
    /* ── Landing ── */
    copyLine1: 'Some evenings begin with a destination.',
    copyLine2: 'The unforgettable ones begin with a feeling.',
    copyClosing: 'Tonight is yours to discover.',
    enter: 'ENTER',
    leave: 'EXIT',
    confirmQ: 'Are you 18 or older?',
    confirmEnter: 'I am 18 or older',
    confirmLeave: 'Exit',

    /* ── Sidebar ── */
    sidebarFooter: 'Pacific coast. After dark.',

    /* ── Nectar ── */
    nectarFutureIntro: 'Future Nectar opportunities may include:',
    nectarFutureList: 'Socializing\nConversations\nParticipation\nSupporting creators\nDiscovering offers\nEvents',

    /* ── Nectar Cabins (3 doors on the Nectar wing page) ── */
    nectarCabin1Name: 'CREATOR SANCTUARY',
    nectarCabin1Body: "You're talented. You're just not sure where to start, or who to trust.\n\nFansRevenue is a free platform built specifically for adult creators. No fees, no catches. The brands pay CrakRevenue, and CrakRevenue pays you. Nothing ever comes out of your earnings.\n\nWhat you get, free:\n- A bio link built for NSFW content, won't get you shadowbanned\n- Real-time stats so you see what's actually working\n- The Creator Academy, training, templates, scripts\n- Brand deals with platforms your fans already use\n- Mental health support through Pineapple Support\n\nThe referral program:\nIf someone signs up through your link, you earn 5% of what they generate, paid by CrakRevenue, not taken from them. For as long as they're active.\n\nI help walk you through setup. If you can't reach FansRevenue at 2 AM, you can reach me.",
    nectarCabin1Cta: 'Enter Creator Sanctuary',
    nectarCabin2Name: 'NECTAR EVENTS',
    nectarCabin2Body: "Welcome to The Nectar Route. Here the desert meets the sea. Emerald Strip is your entry point, a neon-lit stretch of coastline where salt air and Pacific heat blend into the night, and golden Nectar drifts through it all, the currency that unlocks real rewards.\n\nEvery wing you explore earns you Nectar, and it's yours to keep. Your count doesn't disappear. We're building toward promotions, discounts, freebies, contests, and social events tied to this world, so the more you explore now, the more ready you'll be when they drop.\n\nStart learning what's here. If there's something you're looking for and can't find it, reach out by email. <b>WE HAVE MUCH MORE THAN WHAT'S LISTED. A LINK TO OUR REPOSITORY WILL BE AVAILABLE SOON.</b>",
    nectarCabin2Cta: 'Reach the Nectar Team',
    nectarCabin3Name: 'CANTINA VAULT OPPORTUNITIES',
    nectarCabin3Body: "CrakRevenue is the #1 adult CPA network, built for affiliates who are serious about consistent earnings.\n\n- Choose your model, Pay-Per-Lead, Pay-Per-Sale, or RevShare, and promote offers your traffic already wants\n- Smartlink technology automatically matches your visitors to the highest-converting offer\n- Access banner ads, live cam tools, and a real-time dashboard that shows exactly what's working\n- Backed by 15+ years in the industry and a network of 15,000+ active professional affiliates",
    nectarCabin3Cta: 'Open the Vault',
    nectarCabinClose: 'Close',

    /* ── Nectar Engine (Phase 1 — live) ── */
    nectarPointsLabel: 'NECTAR',
    nectarPointsUnit: 'pts',
    nectarProgress: 'wings visited',
    nectarProgressSaved: 'Progress saved on this device',
    nectarExpand: 'View passport',
    nectarCollapse: 'Close',
    nectarToastEarned: '+{points} Nectar — {wing} visited',
    nectarToastComplete: 'All wings visited! Passport complete.',
    nectarPassportTitle: 'PASSPORT COMPLETE',
    nectarPassportSubtitle: 'You have explored every wing of the Cantina.',
    nectarPassportCongrats: 'Every story. Every encounter. Every wing. You came, you saw, you stayed.',
    nectarPassportShareLabel: 'Share your journey',
    nectarPassportShareText: 'I explored all 12 wings of Cantina Virtual and earned {points} Nectar. Every body. Every story. All welcome here.',
    nectarPassportCopyBtn: 'Copy text',
    nectarPassportCopied: 'Copied!',
    nectarPassportClose: 'Return to Explore',
    nectarPassportStamps: 'Stamps collected',
    nectarPassportReset: 'Reset progress',
    nectarPassportResetConfirm: 'Reset all Nectar progress on this device?',

    /* ── District names ── */
    'district.dating.name': 'Dating',
    'district.live-cams.name': 'Live Cams',
    'district.my-free-cams.name': 'My Free Cams',
    'district.ai-companions.name': 'AI Companions',
    'district.fan-sites.name': 'Fansites',
    'district.pay-sites.name': 'Paysites',
    'district.niche.name': 'GAY',
    'district.gaming.name': 'Games',
    'district.our-mission.name': 'TRANSGENDER',
    'district.unique-offers.name': 'Unique Offers',
    'district.nectar.name': 'Nectar',
    'district.ai-porn-gen.name': 'AI PORN GENERATION',

    /* ── District descriptions ── */
    'district.dating.desc':
      'Faint guitar. Tequila slides across the bar. Someone is always watching from the corner.',
    'district.live-cams.desc':
      'The deep alcove. Red lights behind frosted glass. You know what you want.',
    'district.my-free-cams.desc': 'A live window into the night. The rooms are always changing.',
    'district.ai-companions.desc':
      'Where the cantina meets the coast. Neon hums behind every screen.',
    'district.fan-sites.desc':
      'The creators have their own corner. Autographs optional.',
    'district.pay-sites.desc':
      'BEYOND THE VELVET ROPE\nPREMIUM ENTERTAINMENT AWAITS',
    'district.niche.desc':
      'A premium corner of the cantina. Open, welcoming, and always alive.',
    'district.gaming.desc':
      'The cabinets glow in the dark. Someone is already on the high score screen.',
    'district.our-mission.desc':
      'Every Body. Every Story. All Are Welcome Here.',
    'district.unique-offers.desc':
      'One-of-a-kind encounters. Limited time. Only here.',
    'district.nectar.desc':
      'The heartbeat of the Cantina. Earn wings. Collect stamps. Your journey, remembered.',
    'district.ai-porn-gen.desc':
      'NOT another AI companion. This is a creation studio. Generate, edit, upscale, animate.',

    /* ── Resident subtitles ── */
    'resident.girlfriendgpt.subtitle': '',
    /* ── Nectar Cabins ── */
    nectarCabinsIntro: 'Three doors. Three opportunities. Choose yours.',

    /* ── Resident names ── */
    'resident.gay-offer.name': 'LOCAL DATING',
    'resident.dating-encounter.name': 'REAL CONNECTIONS',
    'resident.vicky-milan-dating.name': 'ENJOY A DISCREET DATE',
    'resident.date-player-two.name': 'DATE PLAYER TWO',
    'resident.hometown-flirt.name': 'HOMETOWN FLIRT',
    'resident.camirada.name': 'CAMIRADA',
    'resident.camirada.desc': 'PRIVATE SHOWS WITH SPANISH BEAUTIES!',
    'resident.jerkmate-cams.name': 'JERKMATE',
    'resident.jerkmate-cams.desc': 'LIVE CAMS. TRY FOR FREE.',
    'resident.myfreecams.name': 'MYFREECAMS',
    'resident.myfreecams.desc': 'FREE LIVE CAM COMMUNITY.',
    'resident.ole.name': 'OLÉ',
    'resident.ole.desc': 'Spanish and Latina models',
    'resident.sweepsex.name': 'Sweepsex',
    'resident.sweepsex.desc': 'Exclusive Freemium\nAdult Webcam',
    'resident.imlive.name': "I'm Live",
    'resident.imlive.desc': '100+ NICHES AND SUB-NICHES',
    'resident.xtease.name': 'XTEASE',
    'resident.xtease.desc': 'SWIPE MODE',
    'resident.sweepsex-gay.name': 'GAY CAMS',
    'resident.sweepsex-gay.desc': 'Exclusive Freemium\nAdult Webcam',
    'resident.sweepsex-trans.name': 'TRANS CAMS',
    'resident.sweepsex-trans.desc': 'Exclusive Freemium\nAdult Webcam',
    'resident.imlive-trans.name': 'IMLIVE',
    'resident.imlive-trans.desc': 'Transgender\nLive Cams',
    'resident.datsk-trans.desc': 'Not a typical\ntransgender dating site',
    'resident.imlive-gay.name': 'IMLIVE',
    'resident.imlive-gay.desc': 'GAY',
    'resident.girlfriendgpt.name': 'GIRLFRIEND GPT',
    'resident.candy-ai-male.name': 'CANDY AI MALE',
    'resident.darlink-ai.name': 'DARLINK AI',
    'resident.fanvue-amber.name': 'AMBER SANTORI',
    'resident.fanvue-talia.name': 'TALIA ROSE',
    'resident.fanvue-mila.name': 'MILA LERUE',
    'resident.danika-mori-vip.name': 'DANIKA MORI VIP',
    'resident.bellesa-plus.name': 'BELLESA PLUS',
    'resident.bellesa-plus.desc': 'FILMS AND\nORIGINAL SERIES',
    'resident.sextpanther.name': 'SEXT PANTHER',
    'resident.sextpanther.desc': 'EXPLORE YOUR\nFANTASIES',
    'resident.faphouse.name': 'FAPHOUSE',
    'resident.vixenplus.name': 'VIXENPLUS',
    'resident.vixenplus.desc': '9 SITES $1',
    'resident.manga-rpg.name': 'MANGA RPG',
    'resident.comix-harem-1.name': 'COMIX HAREM',
    'resident.comix-harem-2.name': 'COMIX HAREM',
    'resident.trans-offer.name': 'TRANS PORNSTAR HAREM',
    'resident.xlovegay-cams.name': 'XLOVEGAY CAMS',
    'resident.royal-cams.name': 'ROYAL CAMS',
    'resident.jermate-trans.name': 'JERKMATE TRANSGENDER',
    'resident.soda-offer.name': 'CAMSODA TRANSGENDER',
    /* ── Resident descriptions ── */
    'resident.girlfriendgpt.desc':
      'She remembers every conversation. Every name.',
    'resident.darlink-ai.desc':
      'CREATE YOUR COMPANION\nYOUR STORY EVOLVES',
    'resident.candy-ai-male.desc':
      'YOUR AI COMPANION\nBUILT FOR CONNECTION',
    'resident.dating-encounter.desc':
      'Someone is waiting. The bar is open.',
    'resident.date-player-two.desc':
      'FIND YOUR PLAYER TWO',
    'resident.hometown-flirt.desc':
      'Only available in the USA',
    'resident.manga-rpg.desc':
      'BUILD YOUR GUILD\nBEGIN THE ADVENTURE',
    'resident.comix-harem-1.desc':
      'BUILD YOUR HAREM\nCREATE YOUR STORY',
    'resident.comix-harem-2.desc':
      'YOUR CHOICES MATTER\nEVERY PATH CHANGES',
    'resident.trans-offer.desc':
      'BUILD YOUR ROSTER\nCHOOSE YOUR SCENES',
    'resident.gay-offer.desc':
      'FIND YOUR MATCH TONIGHT',
    'resident.royal-cams.desc':
      'LIVE CAMS.\nNO LIMITS.',
    'resident.dirty-dating.name': 'DIRTY DATING',
    'resident.smok.name': 'SMOKE AND POKE',
    'resident.vescina-pasionales.name': 'VESCINA PASIONALES',
    'resident.vescina-pasionales.desc': 'LATAM DATING',
    'resident.sexymeet.name': 'Sexymeet.tv',
    'resident.dateplayer2-unique.name': 'DATEPLAYER2',
    'resident.dateplayer2-unique.desc': 'GEEK DATING MADE EASY!',
    'resident.x-game-hub.name': 'X Game Hub',
    'resident.x-game-hub.desc': 'ADULT INTERACTIVE\nGAMING',
    'resident.oopsie.name': 'Oopsie',
    'resident.oopsie.desc': 'OUTRAGEOUS SITUATIONS',
    'resident.cozy.name': 'COZY',
    'resident.cozy.desc': 'MATURE ADULTS FIND COMPANIONSHIP',
    'resident.instabang-latinas.name': 'INSTABANG',
    'resident.instabang-latinas.desc': 'HOOKUP & TRADE NAKED SELFIES',
    'resident.crossdressing-fun.name': 'DATING',
    'resident.crossdressing-fun.desc':
      'Vibrant Crossdresser\nNetwork',
    'resident.jermate-trans.desc':
      'LIVE TRANS PERFORMERS\nREADY TO CHAT',
    'resident.soda-offer.desc':
      'TRANS CAM MODELS\nON DEMAND',
    'resident.nectar-ai.name': 'NECTAR AI',
    'resident.nectar-ai.desc': 'IMMERSIVE AI COMPANIONS\nMEMORY, VOICE & VIDEO',
    'resident.lusy-ai.name': 'LUSY AI',
    'resident.lusy-ai.desc': '',
    'resident.aff-adult-friend-finder.name': 'ADULT FRIEND FINDER',
    'resident.aff-adult-friend-finder.desc': 'Not a typical dating site',
    'resident.my-mature-passion.name': 'MY MATURE PASSION',
    'resident.my-mature-passion.desc': 'Real passion meets experience',
    'resident.mature-flirts-nearby.name': 'MATURE FLIRTS NEARBY',
    'resident.mature-flirts-nearby.desc': 'She wants to have fun. Perhaps with you?',
    'resident.vlmai-porn-gen.name': 'AI PORN GENERATION',
    'resident.vlmai-porn-gen.desc': '48 FREE CREDITS\nNO CARD REQUIRED',
    'resident.slut-roulette.name': 'SLUT ROULETTE',
    'resident.slut-roulette.desc': 'EXPERIENCE = ADDICTIVE',

    /* ── UI strings ── */
    emptyResidents: 'Residents arriving soon.',

    /* ── Hub ── */
    hubSubtitle: 'Continue your emotion.',
    hubBack: 'Back',
    backToHub: 'Back to Hub',

    /* ── Regular Status ── */
    regularReturn: 'Welcome back.',
    regularFamiliar: "You know your way around here.",
    regularVip: "You're a regular now.",

    /* ── Alive Counter ── */
    aliveText: 'people exploring the cantina right now',

    /* ── Compliance footer ── */
    adultsOnly: '18+ Adults Only',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
  },

  es: {
    /* ── Landing ── */
    copyLine1: 'Algunas noches empiezan con un destino.',
    copyLine2: 'Las inolvidables empiezan con una sensación.',
    copyClosing: 'Esta noche es tuya para descubrir.',
    enter: 'ENTRAR',
    leave: 'SALIR',
    confirmQ: '¿Tienes 18 años o más?',
    confirmEnter: 'Tengo 18 años o más',
    confirmLeave: 'Salir',

    /* ── Sidebar ── */
    sidebarFooter: 'Costa del Pacífico. Después del anochecer.',

    /* ── Nectar ── */
    nectarFutureIntro: 'Las futuras oportunidades de Néctar pueden incluir:',
    nectarFutureList: 'Socializar\nConversaciones\nParticipación\nApoyar a creadores\nDescubrir ofertas\nEventos',

    /* ── Nectar Cabinas (3 puertas en la página del ala Néctar) ── */
    nectarCabinsIntro: 'Tres puertas. Tres oportunidades. Elige la tuya.',
    nectarCabin1Name: 'SANTUARIO DE CREADORES',
    nectarCabin1Body: "Eres talentoso. Solo no estás seguro de por dónde empezar, o en quién confiar.\n\nFansRevenue es una plataforma gratuita construida específicamente para creadores adultos. Sin tarifas, sin trampas. Las marcas le pagan a CrakRevenue, y CrakRevenue te paga a ti. Nunca se descuenta nada de tus ganancias.\n\nLo que obtienes, gratis:\n- Un enlace de biografía construido para contenido NSFW, no te van a shadowbanear\n- Estadísticas en tiempo real para que veas qué realmente funciona\n- La Creator Academy, entrenamiento, plantillas, guiones\n- Acuerdos de marca con plataformas que tus fans ya usan\n- Apoyo de salud mental a través de Pineapple Support\n\nEl programa de referidos:\nSi alguien se registra a través de tu enlace, ganas el 5% de lo que generan, pagado por CrakRevenue, no descontado de ellos. Mientras estén activos.\n\nTe ayudo con la configuración. Si no puedes contactar a FansRevenue a las 2 AM, puedes contactarme a mí.",
    nectarCabin1Cta: 'Entrar al Santuario de Creadores',
    nectarCabin2Name: 'EVENTOS NÉCTAR',
    nectarCabin2Body: "Bienvenido a La Ruta Néctar. Aquí el desierto se encuentra con el mar. Emerald Strip es tu punto de entrada, un tramo de costa iluminado por neón donde el aire salado y el calor del Pacífico se mezclan en la noche, y el Néctar dorado flota entre todo, la moneda que desbloquea recompensas reales.\n\nCada ala que explores te gana Néctar, y es tuyo para quedártelo. Tu conteo no desaparece. Estamos construyendo hacia promociones, descuentos, regalos, concursos y eventos sociales ligados a este mundo, así que entre más explores ahora, más listo estarás cuando salgan.\n\nEmpieza a descubrir lo que hay aquí. Si buscas algo y no lo encuentras, escríbenos por correo. <b>TENEMOS MUCHO MÁS DE LO QUE ESTÁ LISTADO. PRONTO ESTARÁ DISPONIBLE UN ENLACE A NUESTRO REPOSITORIO.</b>",
    nectarCabin2Cta: 'Contactar al Equipo Néctar',
    nectarCabin3Name: 'OPORTUNIDADES DEL VAULT DE LA CANTINA',
    nectarCabin3Body: "CrakRevenue es la red #1 de CPA para adultos, construida para afiliados serios sobre ganancias consistentes.\n\n- Elige tu modelo: Pay-Per-Lead, Pay-Per-Sale o RevShare, y promociona ofertas que tu tráfico ya busca\n- La tecnología Smartlink coincide automáticamente a tus visitantes con la oferta de mayor conversión\n- Accede a anuncios banner, herramientas de cam en vivo y un panel en tiempo real que muestra exactamente qué funciona\n- Respaldado por más de 15 años en la industria y una red de más de 15,000 afiliados profesionales activos",
    nectarCabin3Cta: 'Abrir el Vault',
    nectarCabinClose: 'Cerrar',
    /* ── Nectar Engine (Phase 1 — live) ── */
    nectarPointsLabel: 'NÉCTAR',
    nectarPointsUnit: 'pts',
    nectarProgress: 'alas visitadas',
    nectarProgressSaved: 'Progreso guardado en este dispositivo',
    nectarExpand: 'Ver pasaporte',
    nectarCollapse: 'Cerrar',
    nectarToastEarned: '+{points} Néctar — {wing} visitada',
    nectarToastComplete: '¡Todas las alas visitadas! Pasaporte completo.',
    nectarPassportTitle: 'PASAPORTE COMPLETO',
    nectarPassportSubtitle: 'Has explorado cada ala de la Cantina.',
    nectarPassportCongrats: 'Cada historia. Cada encuentro. Cada ala. Viniste, viste, te quedaste.',
    nectarPassportShareLabel: 'Comparte tu viaje',
    nectarPassportShareText: 'Exploré las 8 alas de Cantina Virtual y gané {points} Néctar. Cada cuerpo. Cada historia. Todos bienvenidos.',
    nectarPassportCopyBtn: 'Copiar texto',
    nectarPassportCopied: '¡Copiado!',
    nectarPassportClose: 'Volver a Explorar',
    nectarPassportStamps: 'Sellos coleccionados',
    nectarPassportReset: 'Reiniciar progreso',
    nectarPassportResetConfirm: '¿Reiniciar todo el progreso de Néctar en este dispositivo?',

    /* ── District names ── */
    'district.dating.name': 'Citas',
    'district.live-cams.name': 'Cámaras en Vivo',
    'district.my-free-cams.name': 'My Free Cams',
    'district.ai-companions.name': 'Compañeros IA',
    'district.fan-sites.name': 'Sitios de Fans',
    'district.pay-sites.name': 'Sitios de Pago',
    'district.niche.name': 'GAY',
    'district.gaming.name': 'Juegos',
    'district.our-mission.name': 'TRANSGENDER',
    'district.unique-offers.name': 'Ofertas Únicas',
    'district.nectar.name': 'Néctar',
    'district.ai-porn-gen.name': 'GENERACION IA',

    /* ── District descriptions ── */
    'district.dating.desc':
      'Una guitarra suena de fondo. El tequila se desliza por la barra. Alguien siempre observa desde la esquina.',
    'district.live-cams.desc':
      'El rincón más profundo. Luces rojas detrás del cristal esmerilado. Sabes lo que buscas.',
    'district.my-free-cams.desc': 'Una ventana en vivo a la noche. Las salas siempre están cambiando.',
    'district.ai-companions.desc':
      'Donde la cantina se encuentra con la costa. El neón zumba detrás de cada pantalla.',
    'district.fan-sites.desc':
      'Las creadoras tienen su propio rincón. Las autografías son opcionales.',
    'district.pay-sites.desc':
      'MÁS ALLÁ DE LA CUERDA DE TERCIPELO\nENTRETENIMIENTO PREMIUM TE ESPERA',
    'district.niche.desc':
      'Un rincón premium de la cantina. Abierto, acogedor, siempre vivo.',
    'district.gaming.desc':
      'Las máquinas brillan en la oscuridad. Alguien ya está en la pantalla de récord.',
    'district.our-mission.desc':
      'Cada Cuerpo. Cada Historia. Todos Son Bienvenidos Aquí.',
    'district.unique-offers.desc':
      'Encuentros únicos. Tiempo limitado. Solo aquí.',
    'district.nectar.desc':
      'El latido de la Cantina. Gana alas. Colecciona sellos. Tu viaje, recordado.',
    'district.ai-porn-gen.desc':
      'NO es otro compañero IA. Este es un estudio de creación. Genera, edita, escala, anima.',

    /* ── Resident names ── */
    'resident.gay-offer.name': 'CITAS LOCALES',
    'resident.dating-encounter.name': 'CONEXIONES REALES',
    'resident.vicky-milan-dating.name': 'CITA DISCRETA',
    'resident.date-player-two.name': 'DATE PLAYER TWO',
    'resident.hometown-flirt.name': 'COQUETEO LOCAL',
    'resident.camirada.name': 'CAMIRADA',
    'resident.camirada.desc': 'SHOWS PRIVADOS CON BELLAS ESPAÑOLAS!',
    'resident.jerkmate-cams.name': 'JERKMATE',
    'resident.jerkmate-cams.desc': 'CÁMARAS EN VIVO. PRUÉBALO GRATIS.',
    'resident.myfreecams.name': 'MYFREECAMS',
    'resident.myfreecams.desc': 'COMUNIDAD GRATUITA DE CAM EN VIVO.',
    'resident.ole.name': 'OLÉ',
    'resident.ole.desc': 'Modelos españolas y latinas',
    'resident.sweepsex.name': 'Sweepsex',
    'resident.sweepsex.desc': 'Webcam Freemium\nExclusiva para adultos',
    'resident.imlive.name': "I'm Live",
    'resident.imlive.desc': '100+ NICHOS Y SUB-NICHOS',
    'resident.xtease.name': 'XTEASE',
    'resident.xtease.desc': 'MODO SWIPE',
    'resident.sweepsex-gay.name': 'GAY CAMS',
    'resident.sweepsex-gay.desc': 'Webcam Freemium\nExclusiva para adultos',
    'resident.sweepsex-trans.name': 'TRANS CAMS',
    'resident.sweepsex-trans.desc': 'Webcam Freemium\nExclusiva para adultos',
    'resident.imlive-trans.name': 'IMLIVE',
    'resident.imlive-trans.desc': 'Transgénero\nCámaras en Vivo',
    'resident.datsk-trans.desc': 'No es un sitio típico\nde citas transgénero',
    'resident.imlive-gay.name': 'IMLIVE',
    'resident.imlive-gay.desc': 'GAY',
    'resident.girlfriendgpt.name': 'NOVIA GPT',
    'resident.candy-ai-male.name': 'CANDY AI MASCULINO',
    'resident.darlink-ai.name': 'DARLINK IA',
    'resident.fanvue-amber.name': 'AMBER SANTORI',
    'resident.fanvue-talia.name': 'TALIA ROSE',
    'resident.fanvue-mila.name': 'MILA LERUE',
    'resident.danika-mori-vip.name': 'DANIKA MORI VIP',
    'resident.bellesa-plus.name': 'BELLESA PLUS',
    'resident.bellesa-plus.desc': 'PELÍCULAS Y\nSERIES ORIGINALES',
    'resident.sextpanther.name': 'SEXT PANTHER',
    'resident.sextpanther.desc': 'EXPLORA TUS\nFANTASÍAS',
    'resident.faphouse.name': 'FAPHOUSE',
    'resident.vixenplus.name': 'VIXENPLUS',
    'resident.vixenplus.desc': '9 SITIOS $1',
    'resident.manga-rpg.name': 'MANGA RPG',
    'resident.comix-harem-1.name': 'COMIX HAREM',
    'resident.comix-harem-2.name': 'COMIX HAREM',
    'resident.trans-offer.name': 'TRANS PORNSTAR HAREM',
    'resident.xlovegay-cams.name': 'XLOVEGAY CAMS',
    'resident.royal-cams.name': 'ROYAL CAMS',
    'resident.jermate-trans.name': 'JERKMATE TRANSGENDER',
    'resident.soda-offer.name': 'CAMSODA TRANSGENDER',
    /* ── Resident descriptions ── */
    'resident.girlfriendgpt.desc':
      'Recuerda cada conversación. Cada nombre.',
    'resident.darlink-ai.desc':
      'CREA A TU COMPAÑERO\nTU HISTORIA EVOLUCIONA',
    'resident.candy-ai-male.desc':
      'TU COMPAÑERO IA\nDISEÑADO PARA CONECTAR',
    'resident.dating-encounter.desc':
      'Alguien te espera. La barra está abierta.',
    'resident.date-player-two.desc':
      'ENCUENTRA A TU PLAYER TWO',
    'resident.hometown-flirt.desc':
      'Solo disponible en Estados Unidos',
    'resident.manga-rpg.desc':
      'CONSTRUYE TU GUILD\nCOMIENZA LA AVENTURA',
    'resident.comix-harem-1.desc':
      'CONSTRUYE TU HAREM\nCREA TU HISTORIA',
    'resident.comix-harem-2.desc':
      'CADA ELECCIÓN IMPORTA\nCADA CAMBIO CUENTA',
    'resident.trans-offer.desc':
      'ARMA TU ROSTER\nELIGE TUS ESCENAS',
    'resident.gay-offer.desc':
      'ENCUENTRA TU PAREJA ESTA NOCHE',
    'resident.royal-cams.desc':
      'CÁMARAS EN VIVO.\nSIN LÍMITES.',
    'resident.dirty-dating.name': 'DIRTY DATING',
    'resident.smok.name': 'SMOKE AND POKE',
    'resident.vescina-pasionales.name': 'VESCINA PASIONALES',
    'resident.vescina-pasionales.desc': 'LATAM DATING',
    'resident.sexymeet.name': 'Sexymeet.tv',
    'resident.dateplayer2-unique.name': 'DATEPLAYER2',
    'resident.dateplayer2-unique.desc': 'CITAS PARA GEEKS FACIL',
    'resident.x-game-hub.name': 'X Game Hub',
    'resident.x-game-hub.desc': 'JUEGOS INTERACTIVOS\nPARA ADULTOS',
    'resident.oopsie.name': 'Oopsie',
    'resident.oopsie.desc': 'SITUACIONES ESCANDALOSAS',
    'resident.cozy.name': 'COZY',
    'resident.cozy.desc': 'ADULTOS MADUROS ENCUENTRAN COMPAÑÍA',
    'resident.instabang-latinas.name': 'INSTABANG',
    'resident.instabang-latinas.desc': 'ENCUENTROS Y FOTOS INTIMAS',
    'resident.crossdressing-fun.name': 'DATING',
    'resident.crossdressing-fun.desc':
      'Red Crossdresser\nActiva',
    'resident.jermate-trans.desc':
      'PERFORMERS TRANS EN VIVO\nLISTAS PARA CHATEAR',
    'resident.soda-offer.desc':
      'MODELOS TRANS EN CAM\nA DEMANDA',
    'resident.nectar-ai.name': 'NECTAR AI',
    'resident.nectar-ai.desc': 'COMPAÑÍA IA INMERSIVA\nMEMORIA, VOZ Y VIDEO',
    'resident.lusy-ai.name': 'LUSY AI',
    'resident.lusy-ai.desc': '',
    'resident.aff-adult-friend-finder.name': 'ADULT FRIEND FINDER',
    'resident.aff-adult-friend-finder.desc': 'No es un sitio\ntípico de citas',
    'resident.my-mature-passion.name': 'MY MATURE PASSION',
    'resident.my-mature-passion.desc': 'Pasión real con experiencia',
    'resident.mature-flirts-nearby.name': 'MATURE FLIRTS NEARBY',
    'resident.mature-flirts-nearby.desc': 'Ella quiere divertirse. Quizás contigo?',
    'resident.vlmai-porn-gen.name': 'GENERACION IA',
    'resident.vlmai-porn-gen.desc': '48 CREDITOS GRATIS\nSIN TARJETA',
    'resident.slut-roulette.name': 'SLUT ROULETTE',
    'resident.slut-roulette.desc': 'LA EXPERIENCIA = ADICTIVA',

    /* ── UI strings ── */
    emptyResidents: 'Los residentes están por llegar.',

    /* ── Hub ── */
    hubSubtitle: 'Continúa tu emoción.',
    hubBack: 'Volver',
    backToHub: 'Volver al Hub',

    /* ── Regular Status ── */
    regularReturn: 'Bienvenido de vuelta.',
    regularFamiliar: 'Ya conoces el camino.',
    regularVip: 'Eres un habitual ahora.',

    /* ── Alive Counter ── */
    aliveText: 'personas explorando la cantina en este momento',

    /* ── Compliance footer ── */
    adultsOnly: 'Solo +18',
    privacy: 'Privacidad',
    terms: 'Términos',
    contact: 'Contacto',
  },
};

/* ── Context ── */
interface LangContextValue {
  lang: Lang;
  t: Record<string, string>;
  onToggleLang: () => void;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({
  lang,
  onToggleLang,
  children,
}: {
  lang: Lang;
  onToggleLang: () => void;
  children: React.ReactNode;
}) {
  const t = T[lang];
  return (
    <LangContext.Provider value={{ lang, t, onToggleLang }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used within a LangProvider');
  return ctx;
}