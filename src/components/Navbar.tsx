import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/efdesign';

interface NavbarProps {
  activeSection: string;
  isLightTheme: boolean;
}

export function Navbar({ activeSection, isLightTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>

      <header className={`site-header ${isLightTheme ? 'site-header--light' : ''}`}>
        <div className="wrap site-header__inner">
          <a href="#inicio" className="brand-mark" aria-label="EF/DESIGN, voltar ao início">
            <span className="brand-ef">ef</span>
            <span className="brand-design">DESIGN</span>
          </a>

          <nav className="nav-desktop" aria-label="Navegação principal">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link ${activeSection === item.id ? 'nav-link--active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav-mobile-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={15} aria-hidden="true" />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="brand-mark">
              <span className="brand-ef">ef</span>
              <span className="brand-design">DESIGN</span>
            </span>
            <button
              type="button"
              className="nav-mobile-btn"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={15} aria-hidden="true" />
              <span>Fechar</span>
            </button>
          </div>

          <ul className="mobile-drawer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={() => setMobileOpen(false)}
                >
                  <span>{item.label}</span>
                  <span style={{ color: 'var(--accent)', fontSize: 18 }}>→</span>
                </a>
              </li>
            ))}
          </ul>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
            <span style={{ color: 'var(--ink-muted)', fontSize: 14 }}>{BRAND.city}</span>
            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--primary"
              onClick={() => setMobileOpen(false)}
            >
              WhatsApp {BRAND.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
