import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { CEP_SCENARIOS } from '../data/efdesign';

type DemoTab = 'deducao' | 'prototipo' | 'integracoes';

export function DemoFrameSection() {
  const [activeTab, setActiveTab] = useState<DemoTab>('deducao');
  const [cityIdx, setCityIdx] = useState(0);
  const [step, setStep] = useState(4);
  const [showLiveSystem, setShowLiveSystem] = useState(true);
  const [loopPaused, setLoopPaused] = useState(false);
  const timersRef = useRef<number[]>([]);

  const scenario = CEP_SCENARIOS[cityIdx] ?? CEP_SCENARIOS[0];

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => clearTimers, []);

  const triggerCascade = (nextCityIdx: number) => {
    clearTimers();
    setCityIdx(nextCityIdx);
    setStep(0);
    timersRef.current = [
      window.setTimeout(() => setStep(1), 120),
      window.setTimeout(() => setStep(2), 340),
      window.setTimeout(() => setStep(3), 560),
      window.setTimeout(() => setStep(4), 780),
    ];
  };

  return (
    <section id="sob-medida" className="section demo-section" aria-labelledby="demo-heading">
      <div className="wrap">
        <div className="demo-layout">
          <div>
            <h2 id="demo-heading" className="heading-lg">
              O sistema deduz antes de perguntar.
            </h2>

            <p className="lead" style={{ marginTop: 18, maxWidth: '42ch' }}>
              Conversamos com quem opera todo dia e entregamos um protótipo navegável antes da aprovação.
            </p>

            <div className="demo-tabs" role="tablist" aria-label="Capacidades de desenvolvimento">
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'deducao'}
                className={`demo-tab-btn ${activeTab === 'deducao' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('deducao')}
              >
                <span>Dedução automática</span>
                <span>→</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'prototipo'}
                className={`demo-tab-btn ${activeTab === 'prototipo' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('prototipo')}
              >
                <span>Protótipo navegável antes do código</span>
                <span>→</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'integracoes'}
                className={`demo-tab-btn ${activeTab === 'integracoes' ? 'is-active' : ''}`}
                onClick={() => setActiveTab('integracoes')}
              >
                <span>Integrações fiscais e bancárias</span>
                <span>→</span>
              </button>
            </div>
          </div>

          <div className="demo-window" role="tabpanel">
            <div className="demo-window__head">
              <span style={{ fontSize: 14, fontWeight: 500 }}>
                {activeTab === 'deducao' && 'Simulação de preenchimento por CEP'}
                {activeTab === 'prototipo' && 'Comparação pré-aprovação e produção'}
                {activeTab === 'integracoes' && 'Serviços externos em operação'}
              </span>

              {activeTab === 'integracoes' && (
                <button
                  type="button"
                  className="frame-pause-btn"
                  onClick={() => setLoopPaused((p) => !p)}
                  aria-label={loopPaused ? 'Retomar pulsos do diagrama' : 'Pausar pulsos do diagrama'}
                >
                  {loopPaused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}
                </button>
              )}
            </div>

            {activeTab === 'deducao' && (
              <>
                <div className="city-pills">
                  {CEP_SCENARIOS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`city-pill ${cityIdx === idx ? 'is-active' : ''}`}
                      onClick={() => triggerCascade(idx)}
                    >
                      {item.city}
                    </button>
                  ))}
                </div>

                <svg width="100%" height="12" viewBox="0 0 400 12" preserveAspectRatio="none" aria-hidden="true">
                  <line x1="0" y1="6" x2="400" y2="6" stroke="rgba(255,237,215,0.12)" strokeWidth="1" />
                  <line
                    x1="0"
                    y1="6"
                    x2="400"
                    y2="6"
                    stroke="#dc5000"
                    strokeWidth="2"
                    style={{
                      transform: `scaleX(${step / 4})`,
                      transformOrigin: '0px 6px',
                      transition: 'transform 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  />
                </svg>

                <div className="deduction-list">
                  <div className={`deduction-row ${step >= 1 ? 'is-done' : ''}`}>
                    <span className="deduction-row__label">CEP informado</span>
                    <span className="deduction-row__value">{scenario.cep}</span>
                  </div>
                  <div className={`deduction-row ${step >= 2 ? 'is-done' : ''}`}>
                    <span className="deduction-row__label">Município deduzido</span>
                    <span className="deduction-row__value">{scenario.ibge}</span>
                  </div>
                  <div className={`deduction-row ${step >= 3 ? 'is-done' : ''}`}>
                    <span className="deduction-row__label">Regra fiscal aplicada</span>
                    <span className="deduction-row__value">{scenario.fiscalRule}</span>
                  </div>
                  <div className={`deduction-row ${step >= 4 ? 'is-done' : ''}`}>
                    <span className="deduction-row__label">Emissão e cobrança</span>
                    <span className="deduction-row__value">{scenario.nfeStatus} · {scenario.billing}</span>
                  </div>
                </div>
              </>
            )}

            {activeTab === 'prototipo' && (
              <div className="proto-stage">
                <div className="city-pills">
                  <button
                    type="button"
                    className={`city-pill ${!showLiveSystem ? 'is-active' : ''}`}
                    onClick={() => setShowLiveSystem(false)}
                  >
                    Protótipo HTML clicável
                  </button>
                  <button
                    type="button"
                    className={`city-pill ${showLiveSystem ? 'is-active' : ''}`}
                    onClick={() => setShowLiveSystem(true)}
                  >
                    Sistema final em 5 filiais
                  </button>
                </div>

                {!showLiveSystem ? (
                  <div className="proto-panel">
                    <div style={{ fontSize: 13, color: 'var(--ink-muted)' }}>Etapa anterior à aprovação</div>
                    <p style={{ marginTop: 10, fontSize: 16, fontWeight: 500 }}>
                      Fluxo navegável no navegador com dados fictícios da recepção, expedição e representante.
                    </p>
                    <p style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-muted)' }}>
                      Toda tela é testada por quem vai operar antes de uma linha de backend ser escrita.
                    </p>
                  </div>
                ) : (
                  <div className="proto-panel proto-panel--live">
                    <div style={{ fontSize: 13, color: 'var(--accent)' }}>Exemplo real · ERP ePiso</div>
                    <p style={{ marginTop: 10, fontSize: 16, fontWeight: 500 }}>
                      Orçamento, pedido, NF-e com contingência e baixa automática de boleto e Pix no mesmo fluxo.
                    </p>
                    <p style={{ marginTop: 10, fontSize: 14, color: 'var(--ink-muted)' }}>
                      Entrada de XML de fornecedor, importação por contêiner e consulta pública de estoque no site.
                    </p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'integracoes' && (
              <div>
                <svg viewBox="0 0 480 210" width="100%" height="210" role="img" aria-label="Diagrama de integrações">
                  {[
                    { x: 90, y: 36, label: 'SEFAZ NF-e' },
                    { x: 90, y: 105, label: 'Pix e Boleto' },
                    { x: 90, y: 174, label: 'WhatsApp API' },
                    { x: 390, y: 36, label: 'Booking iCal' },
                    { x: 390, y: 105, label: 'App Store' },
                    { x: 390, y: 174, label: 'Google Play' },
                  ].map((node) => (
                    <g key={node.label}>
                      <line
                        x1="240"
                        y1="105"
                        x2={node.x}
                        y2={node.y}
                        stroke="rgba(255,237,215,0.16)"
                        strokeWidth="1"
                      />
                      {!loopPaused && (
                        <line
                          x1="240"
                          y1="105"
                          x2={node.x}
                          y2={node.y}
                          className="pulse-line"
                        />
                      )}
                      <rect
                        x={node.x - 62}
                        y={node.y - 18}
                        width="124"
                        height="36"
                        rx="18"
                        fill="#100904"
                        stroke="rgba(255,237,215,0.2)"
                      />
                      <text
                        x={node.x}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill="#ffedd7"
                        fontSize="12"
                        fontFamily="Inter Tight, sans-serif"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}

                  <circle cx="240" cy="105" r="34" fill="#dc5000" />
                  <text
                    x="240"
                    y="109"
                    textAnchor="middle"
                    fill="#ffedd7"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter Tight, sans-serif"
                  >
                    Sistema
                  </text>
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
