'use client';

export function GayCampaignBanner() {
  return (
    <div className="gay-campaign-banners" aria-label="Featured gay dating offer">
      <a
        className="gay-campaign-banner"
        href="https://mennation.com/"
        target="_blank"
        rel="noopener noreferrer sponsored"
        aria-label="Visit MenNation"
      >
        <img src="/campaign-assets/transgender-brand-mark.jpg" alt="Pride campaign mark" loading="lazy" />
      </a>
    </div>
  );
}
