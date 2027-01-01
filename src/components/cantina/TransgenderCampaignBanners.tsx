'use client';

const CAMPAIGN_BANNERS = [
  {
    name: 'TransDate',
    image: '/campaign-assets/transdates-brand-banner.jpg',
    href: 'https://t.datsk9.com/413627/6497?aff_sub=Cantina+&source=X&aff_sub5=SF_006OG000004lmDN&aff_sub4=AT_0018',
  },
  {
    name: "Men's Nation",
    image: '/campaign-assets/transgender-brand-mark.jpg',
    href: 'https://t.datsk9.com/413627/6488?aff_sub=Cantina+&source=X&aff_sub5=SF_006OG000004lmDN',
  },
];

export function TransgenderCampaignBanners() {
  return (
    <div className="transgender-campaign-banners" aria-label="Featured transgender offers">
      {CAMPAIGN_BANNERS.map((banner) => (
        <a
          className="transgender-campaign-banner"
          href={banner.href}
          key={banner.name}
          target="_blank"
          rel="noopener noreferrer sponsored"
          aria-label={`Visit ${banner.name}`}
        >
          <img src={banner.image} alt={banner.name} loading="lazy" />
        </a>
      ))}
    </div>
  );
}
