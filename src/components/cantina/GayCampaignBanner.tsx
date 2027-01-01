'use client';

export function GayCampaignBanner() {
  return (
    <div className="campaign-banner-grid" aria-label="Featured gay dating offer">
      <a
        className="campaign-square-card"
        href="https://mennation.com/"
        target="_blank"
        rel="noopener noreferrer sponsored"
      >
        <span className="campaign-square-title">MENNATION</span>
        <img src="/campaign-assets/transgender-brand-mark.jpg" alt="MenNation campaign artwork" loading="lazy" />
        <span className="campaign-square-description">Meet men nearby. Start a conversation.</span>
      </a>
    </div>
  );
}
