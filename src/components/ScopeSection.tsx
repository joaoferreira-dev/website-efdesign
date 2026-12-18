import { SCOPE_OPTIONS } from '../data/efdesign';

interface ScopeSectionProps {
  selectedTier: 1 | 2 | 3;
  onTierChange: (tier: 1 | 2 | 3) => void;
}

const LAYER_NAMES: Record<1 | 2 | 3, string> = {
  1: 'Site ou loja headless',
  2: 'Sistema de gestão e motor fiscal',
  3: 'Apps nas lojas e agentes de IA',
};

export function ScopeSection({ selectedTier, onTierChange }: ScopeSectionProps) {
  const active = SCOPE_OPTIONS.find((opt) => opt.layers === selectedTier) ?? SCOPE_OPTIONS[1];

  return (
    <section id="solucoes" className="section scope-section" aria-labelledby="scope-heading">
      <div className="wrap">
        <h2 id="scope-heading" className="heading-lg">
          Do site à plataforma completa.
        </h2>

        <div className="scope-tabs" role="tablist" aria-label="Escopo de projeto">
          {SCOPE_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={selectedTier === opt.layers}
              className={`scope-tab ${selectedTier === opt.layers ? 'is-active' : ''}`}
              onClick={() => onTierChange(opt.layers)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="scope-panel" role="tabpanel" aria-label={active.label}>
          <div>
            <h3 className="heading-md">{active.title}</h3>
            <p style={{ marginTop: 12, fontSize: 16, lineHeight: 1.6, color: 'var(--ink-muted)', maxWidth: '52ch' }}>
              {active.description}
            </p>

            <ul style={{ marginTop: 24, display: 'grid', gap: 10 }}>
              {active.items.map((line) => (
                <li key={line} style={{ fontSize: 15, display: 'flex', gap: 10 }}>
                  <span style={{ color: 'var(--accent)' }}>•</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            <div style={{ marginTop: 28 }}>
              <a href="#contato" className="btn btn--primary">
                Orçar {active.label}
              </a>
            </div>
          </div>

          <div className="scope-layers" aria-label="Camadas da arquitetura">
            {([3, 2, 1] as const).map((layerNum, idx) => {
              const activeLayer = layerNum <= selectedTier;
              const busActive = layerNum <= selectedTier && layerNum > 1;
              return (
                <div key={layerNum} style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <button
                    type="button"
                    className={`scope-layer-btn ${activeLayer ? 'is-active' : ''}`}
                    onClick={() => onTierChange(layerNum)}
                  >
                    {LAYER_NAMES[layerNum]}
                  </button>

                  {idx < 2 && (
                    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
                      <line
                        x1="10"
                        y1="0"
                        x2="10"
                        y2="20"
                        className={busActive ? 'scope-bus-line is-active' : 'scope-bus-line'}
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
