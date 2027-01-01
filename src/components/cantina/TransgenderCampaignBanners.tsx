'use client';

const CAMPAIGN_BANNERS = [
  {
    name: 'TRANSDATE',
    description: 'Meet trans singles. Make a genuine connection.',
    image: '/campaign-assets/transdates-brand-banner.jpg',
    href: 'https://t.datsk9.com/413627/6497?aff_sub=Cantina+&source=X&aff_sub5=SF_006OG000004lmDN&aff_sub4=AT_0018',
  },
];

export function TransgenderCampaignBanners() {
  return (
    <div className="campaign-banner-grid" aria-label="Featured transgender offers">
      {CAMPAIGN_BANNERS.map((banner) => (
        <a
          className="campaign-square-card"
          href={banner.href}
          key={banner.name}
          target="_blank"
          rel="noopener noreferrer sponsored"
        >
          <span className="campaign-square-title">{banner.name}</span>
          <img src={banner.image} alt={banner.name} loading="lazy" />
          <span className="campaign-square-description">{banner.description}</span>
        </a>
      ))}
    </div>
  );
}
