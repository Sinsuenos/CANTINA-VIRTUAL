'use client';

import { useLang } from '@/lib/i18n';

const AFFILIATE_URL = 'https://t.vlmai-5.com/413627/8393?aff_sub=Cantina++&source=X&aff_sub5=SF_006OG000004lmDN';

export function NectarSpotlight({ context }: { context: 'ai' | 'games' }) {
  const { lang } = useLang();
  const es = lang === 'es';

  return (
    <section
      aria-labelledby="nectar-spotlight-title"
      className="nectar-spotlight"
      style={{
        width: '100%',
        margin: '1.5rem 0 2rem',
        padding: 'clamp(1.1rem, 3vw, 2rem)',
        border: '1px solid rgba(0, 245, 255, .28)',
        borderRadius: '18px',
        background: 'linear-gradient(135deg, rgba(8, 15, 22, .96), rgba(28, 10, 20, .94))',
        boxShadow: '0 18px 55px rgba(0,0,0,.28)',
        color: '#f5f0e8',
      }}
    >
      <div style={{ color: '#72e8e5', fontSize: '.72rem', fontWeight: 800, letterSpacing: '.18em', textTransform: 'uppercase' }}>
        {es ? 'DESTACADO · EXPERIENCIA INTERACTIVA' : 'FEATURED · INTERACTIVE EXPERIENCE'}
      </div>
      <h3 id="nectar-spotlight-title" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', lineHeight: 1.12, margin: '.55rem 0 .8rem', color: '#fff' }}>
        {es ? 'NECTAR AI: una conversación que puede convertirse en una historia' : 'NECTAR AI: where a conversation can become a whole story'}
      </h3>
      <div
        className="nectar-official-artwork"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 190px), 1fr))',
          gap: '12px',
          margin: '1.2rem 0 1.5rem',
        }}
      >
        <figure style={{ margin: 0, overflow: 'hidden', borderRadius: '13px', border: '1px solid rgba(255,255,255,.14)', background: '#08090d' }}>
          <img src="https://cdn.sanity.io/images/bf00glst/production/f02262ee597f7b83a188991b36ff26c5aeae95be-370x719.png?auto=format&fit=max&w=740" alt="Nectar Comics official Explore gallery" loading="lazy" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'cover', objectPosition: 'top center' }} />
          <figcaption style={{ padding: '.65rem .8rem', color: '#f4c56b', fontSize: '.78rem', fontWeight: 800, letterSpacing: '.08em' }}>{es ? 'CÓMICS · HISTORIAS EN VIÑETAS' : 'COMICS · STORIES IN PANELS'}</figcaption>
        </figure>
        <figure style={{ margin: 0, overflow: 'hidden', borderRadius: '13px', border: '1px solid rgba(255,255,255,.14)', background: '#08090d' }}>
          <img src="https://cdn.sanity.io/images/bf00glst/production/2b436b97358f8b8f31a38300a453765ea6325c3a-370x719.png?auto=format&fit=max&w=740" alt="Nectar Comics official dialogue and thought balloon editor" loading="lazy" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'cover', objectPosition: 'top center' }} />
          <figcaption style={{ padding: '.65rem .8rem', color: '#f4c56b', fontSize: '.78rem', fontWeight: 800, letterSpacing: '.08em' }}>{es ? 'DIÁLOGO · GLOBOS Y PANELES' : 'DIALOGUE · BALLOONS & PANELS'}</figcaption>
        </figure>
        <figure style={{ margin: 0, overflow: 'hidden', borderRadius: '13px', border: '1px solid rgba(255,255,255,.14)', background: '#08090d' }}>
          <img src="https://cdn.sanity.io/images/bf00glst/production/c958d4ddc3dea591d74ee673f2bfd196bb2eabc7-370x639.png?auto=format&fit=max&w=740" alt="Nectar Studio Mode official story planning interface" loading="lazy" style={{ display: 'block', width: '100%', height: '220px', objectFit: 'cover', objectPosition: 'top center' }} />
          <figcaption style={{ padding: '.65rem .8rem', color: '#f4c56b', fontSize: '.78rem', fontWeight: 800, letterSpacing: '.08em' }}>{es ? 'STUDIO · EPISODIOS CINEMATOGRÁFICOS' : 'STUDIO · CINEMATIC EPISODES'}</figcaption>
        </figure>
      </div>

      <p style={{ maxWidth: '900px', color: '#d6d0cc', lineHeight: 1.75, marginBottom: '1.1rem' }}>
        {es
          ? 'Nectar va más allá del chat tradicional. Puedes crear un personaje con apariencia, personalidad y trasfondo propios; conversar por mensajes; escuchar respuestas; hablar en llamadas de voz; y convertir una idea o conversación en imágenes, cómics de varios paneles o episodios cortos de video. Es una caja de herramientas para contar historias interactivas, no solamente una ventana de chat.'
          : 'Nectar goes well beyond a conventional chat window. Build a character with a chosen appearance, personality and backstory; continue the story through messages; hear replies; talk in live voice calls; and turn an idea or conversation into generated images, multi-panel comics or short video episodes. It is an interactive storytelling toolkit, not just another chatbot.'}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 235px), 1fr))', gap: '1rem', margin: '1.2rem 0' }}>
        <article style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,.045)' }}>
          <h4 style={{ color: '#72e8e5', fontWeight: 800, marginBottom: '.45rem' }}>{es ? 'PERSONAJES Y RELACIONES' : 'CHARACTERS & CONNECTIONS'}</h4>
          <p style={{ color: '#d6d0cc', lineHeight: 1.65, fontSize: '.92rem' }}>
            {es ? 'Diseña apariencia, personalidad, saludo e historia. Usa personajes existentes o crea los tuyos. Los chats grupales permiten que varios personajes interactúen entre sí: pueden debatir, coquetear, formar alianzas o cambiar el rumbo de una escena.' : 'Design appearance, personality, greeting and backstory. Start with an existing companion or create your own. Group chats bring multiple characters into one scene, where they can respond to one another, disagree, flirt, form alliances and change the direction of the story.'}
          </p>
        </article>
        <article style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,.045)' }}>
          <h4 style={{ color: '#72e8e5', fontWeight: 800, marginBottom: '.45rem' }}>{es ? 'MENSAJES, MEMORIA Y VOZ' : 'MESSAGES, MEMORY & VOICE'}</h4>
          <p style={{ color: '#d6d0cc', lineHeight: 1.65, fontSize: '.92rem' }}>
            {es ? 'Elige respuestas breves tipo SMS o narración extensa. Los estilos Bubble Texting, RPG y Visual Novel cambian el ritmo. La memoria ayuda a conservar detalles importantes, aunque su alcance depende del plan y de la configuración. También hay mensajes de voz y llamadas en vivo; las llamadas se cobran por minuto.' : 'Choose quick, text-message-style replies or longer narrative scenes. Bubble Texting, RPG and Visual Novel styles change the feel of a conversation. Memory can retain important details, but its depth depends on plan and settings. Voice messages and live calls add another layer; voice calls are charged by the minute.'}
          </p>
        </article>
        <article style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,.045)' }}>
          <h4 style={{ color: '#72e8e5', fontWeight: 800, marginBottom: '.45rem' }}>{es ? 'CÓMICS Y EPISODIOS' : 'COMICS & EPISODES'}</h4>
          <p style={{ color: '#d6d0cc', lineHeight: 1.65, fontSize: '.92rem' }}>
            {es ? 'Nectar Comics convierte una idea o un chat en una historieta de varios paneles. Studio Mode transforma una idea o conversación en episodios cortos: el agente ayuda a planear la historia, definir dirección creativa, revisar recursos y editar, extender o regenerar escenas.' : 'Nectar Comics turns an idea or an existing chat into a multi-panel comic. Studio Mode takes an idea or conversation into short episodes: its agent helps plan the story, shape creative direction, review assets and edit, extend or regenerate scenes.'}
          </p>
        </article>
        <article style={{ padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,.045)' }}>
          <h4 style={{ color: '#72e8e5', fontWeight: 800, marginBottom: '.45rem' }}>{es ? 'IMÁGENES, VIDEO Y HERRAMIENTAS' : 'IMAGES, VIDEO & CREATOR TOOLS'}</h4>
          <p style={{ color: '#d6d0cc', lineHeight: 1.65, fontSize: '.92rem' }}>
            {es ? 'Genera imágenes desde descripciones o escenas, y crea videos desde texto o imágenes. Las herramientas comunitarias de tu captura incluyen Prompt Architect para estructurar prompts, Character Builder para diseñar personajes, Chat Toolkit para guardar borradores, buscar memorias y exportar chats, y Nectar Wiki como guía comunitaria.' : 'Generate images from prompts or scenes, and create video from text or an existing image. The community tools in your screenshot add Prompt Architect for better prompts, Character Builder for structured characters, Chat Toolkit to save drafts, search memories and export chats, and Nectar Wiki as a community guide.'}
          </p>
        </article>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,.12)', paddingTop: '1rem', marginTop: '.5rem' }}>
        <h4 style={{ color: '#f4c56b', fontWeight: 800, marginBottom: '.4rem' }}>
          {context === 'games'
            ? (es ? 'POR QUÉ TAMBIÉN EN JUEGOS' : 'WHY IT ALSO BELONGS IN GAMES')
            : (es ? 'MÁS QUE UN CHAT' : 'MORE THAN A CHAT')}
        </h4>
        <p style={{ color: '#d6d0cc', lineHeight: 1.7, maxWidth: '900px' }}>
          {context === 'games'
            ? (es ? 'No es un videojuego tradicional con niveles y puntuaciones. Su atractivo para esta sección es la narrativa interactiva: escenarios, personajes múltiples, modo RPG, estadísticas de relación y novelas visuales. Piensa en una historia que se desarrolla contigo, con opciones creativas y resultados que cambian según la conversación.' : 'This is not a conventional video game with levels and scores. Its fit here is interactive narrative: scenarios, multiple characters, RPG mode, relationship-style stats and visual-novel presentation. Think of a story that develops with you, shaped by the characters and the direction of the conversation.')
            : (es ? 'La diferencia está en poder cambiar de formato sin abandonar el universo de tus personajes: texto, voz, imágenes, cómic y episodios cortos conectados por una misma idea o conversación.' : 'The difference is the ability to move between formats without leaving the world of your characters: text, voice, images, comics and short episodes connected by the same idea or conversation.')}
        </p>
      </div>

      <p style={{ color: '#aaa2a0', fontSize: '.8rem', lineHeight: 1.55, marginTop: '1rem' }}>
        {es
          ? 'Solo para mayores de 18 años. Las funciones, límites y créditos dependen del plan; algunas funciones avanzadas, incluidos Comics, memoria a largo plazo, video y llamadas de voz, requieren Ultimate. Revisa el precio en créditos antes de confirmar una generación o llamada.'
          : '18+ only. Features, limits and credits depend on the plan; advanced features including Comics, long-term memory, video and voice chat require Ultimate. Check the credit cost before confirming a generation or call.'}
      </p>
      <a
        href={AFFILIATE_URL}
        target="_blank"
        rel="noopener noreferrer sponsored"
        onClick={() => { /* tracked by the surrounding offer card as well */ }}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginTop: '.45rem', padding: '.8rem 1.2rem', borderRadius: '999px', background: 'linear-gradient(90deg, #d4a017, #f2cf75)', color: '#15110b', fontWeight: 900, textDecoration: 'none', letterSpacing: '.04em' }}
      >
        {es ? 'EXPLORAR NECTAR AI ↗' : 'EXPLORE NECTAR AI ↗'}
      </a>
    </section>
  );
}
