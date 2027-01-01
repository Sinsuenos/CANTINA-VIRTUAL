'use client';

import { DISTRICTS, type District } from '@/data/rooms';
import { useLang } from '@/lib/i18n';
import { PointsWidget } from '@/components/nectar-engine';

interface SidebarHubProps {
  activeDistrict: string;
  onDistrictChange: (id: string) => void;
  onBackToHub: () => void;
  onViewPassport?: () => void;
}

export function SidebarHub({ activeDistrict, onDistrictChange, onBackToHub, onViewPassport }: SidebarHubProps) {
  const { t } = useLang();
  const isJerkmateWing = activeDistrict === 'jerkmate-live';

  return (
    <nav className={`sidebar-hub${isJerkmateWing ? ' sidebar-hub-jerkmate' : ''}`}>
      {!isJerkmateWing && (
        <div className="sidebar-nectar-wrap">
          <PointsWidget onViewPassport={onViewPassport} />
        </div>
      )}

      <div className="sidebar-brand">
        <span className="sidebar-brand-name">Cantina</span>
        <span className="sidebar-brand-sub">Virtual</span>
      </div>

      <div className="sidebar-divider" />

      <button className="sidebar-back-hub" onClick={onBackToHub}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        <span>{t.backToHub}</span>
      </button>

      <div className="sidebar-divider" />

      <ul className="sidebar-nav">
        {DISTRICTS.map((district: District) => {
          const isActive = activeDistrict === district.id;
          return (
            <li key={district.id}>
              <button
                onClick={() => onDistrictChange(district.id)}
                className={`sidebar-item${isActive ? ' active' : ''}`}
              >
                <span className="sidebar-item-name">
                  {t[`district.${district.id}.name`] || district.name}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="sidebar-footer">
        <div className="sidebar-divider" />
        <p className="sidebar-footer-text">{t.sidebarFooter}</p>
      </div>
    </nav>
  );
}
