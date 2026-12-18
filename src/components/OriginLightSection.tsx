import { ArrowUpRight } from 'lucide-react';
import { PUBLISHED_APPS } from '../data/efdesign';

export function OriginLightSection() {
  return (
    <section
      id="origem"
      className="section origin-section"
      data-theme="light"
      aria-labelledby="origin-heading"
    >
      <div className="wrap">
        <div className="origin-grid">
          <div>
            <h2 id="origin-heading" className="heading-lg" style={{ maxWidth: '14ch' }}>
              Direção de arte e código.
            </h2>

            <div className="origin-plate" aria-hidden="true">
              <span style={{ fontSize: 14, color: 'var(--ink-dark-muted)' }}>
                São Paulo · desde os anos 2000
              </span>
              <div className="origin-olive-block" />
            </div>
          </div>

          <div>
            <p style={{ fontSize: 'clamp(1.1rem, 1.45vw, 1.32rem)', lineHeight: 1.55 }}>
              A EF/DESIGN nasceu no início dos anos 2000 das mãos de um fotógrafo e diretor de arte. Interface,
              fluxo e hierarquia visual de cada tela passam por quem trabalha com composição há mais de vinte anos.
            </p>

            <p style={{ marginTop: 18, fontSize: 16, lineHeight: 1.6, color: 'var(--ink-dark-muted)' }}>
              Do portfólio de arquitetura ao ERP multi-filial conectado à SEFAZ, cada projeto nasce de código próprio,
              roda em servidor dedicado e segue com suporte direto depois de publicado — inclusive nos aplicativos
              que levamos até a aprovação na App Store e no Google Play.
            </p>

            <div className="apps-minimal-row" aria-label="Aplicativos publicados nas lojas">
              {PUBLISHED_APPS.map((app) => (
                <a
                  key={app.name}
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="app-minimal-link"
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 16 }}>{app.name}</div>
                    <div style={{ fontSize: 13.5, color: 'var(--ink-dark-muted)', marginTop: 2 }}>{app.note}</div>
                  </div>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
