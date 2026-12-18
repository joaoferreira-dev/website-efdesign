import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCT_CHAPTERS, ProductChapter } from '../data/efdesign';

type ProductId = ProductChapter['id'];

export function ProductsChaptersSection() {
  const [activeId, setActiveId] = useState<ProductId>('fleeto');
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({});

  // Interactive demo states per product
  const [fleetoSigned, setFleetoSigned] = useState(false);
  const [ocupoBooked, setOcupoBooked] = useState(true);
  const [fluxiaHandoff, setFluxiaHandoff] = useState(false);
  const [pubApproved, setPubApproved] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-product-id') as ProductId | null;
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-38% 0px -45% 0px', threshold: 0 }
    );

    Object.values(chapterRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeChapter = PRODUCT_CHAPTERS.find((p) => p.id === activeId) ?? PRODUCT_CHAPTERS[0];

  return (
    <section id="produtos" className="section chapters-section" aria-labelledby="products-heading">
      <div className="wrap">
        <h2 id="products-heading" className="heading-lg" style={{ maxWidth: '18ch' }}>
          Plataformas próprias em uso diário.
        </h2>

        <div className="chapters-grid">
          <div className="chapters-list">
            {PRODUCT_CHAPTERS.map((chapter) => {
              const isCurrent = chapter.id === activeId;
              return (
                <article
                  key={chapter.id}
                  ref={(el) => {
                    chapterRefs.current[chapter.id] = el;
                  }}
                  data-product-id={chapter.id}
                  className={`chapter-item ${isCurrent ? 'is-active' : ''}`}
                  onClick={() => setActiveId(chapter.id)}
                >
                  <h3 className="heading-md">{chapter.name}</h3>
                  <p style={{ marginTop: 10, fontSize: 16, lineHeight: 1.55 }}>{chapter.summary}</p>
                  <p style={{ marginTop: 8, fontSize: 14.5, color: 'var(--ink-muted)', lineHeight: 1.55 }}>
                    {chapter.detail}
                  </p>
                  <div style={{ marginTop: 14 }}>
                    <a
                      href={chapter.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span>{chapter.urlLabel}</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="chapter-sticky-wrap">
            <div className="chapter-stage-card" aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
                <span style={{ fontSize: 18, fontWeight: 600 }}>{activeChapter.name}</span>
                <span style={{ fontSize: 13.5, color: 'var(--ink-muted)' }}>{activeChapter.urlLabel}</span>
              </div>

              {activeId === 'fleeto' && (
                <>
                  <div className="deduction-list">
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Parada 01 · Santos/SP</span>
                      <span className="deduction-row__value">Assinado</span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Parada 02 · Guarujá/SP</span>
                      <span
                        className="deduction-row__value"
                        style={{ color: fleetoSigned ? '#9cc46b' : 'var(--accent)' }}
                      >
                        {fleetoSigned ? 'Assinado · WhatsApp enviado' : 'Em rota'}
                      </span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Checklist veículo</span>
                      <span className="deduction-row__value">Conferido na expedição</span>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="sim-btn"
                      onClick={() => setFleetoSigned((v) => !v)}
                    >
                      {fleetoSigned ? 'Reiniciar parada 02' : 'Assinar entrega em Guarujá'}
                    </button>
                  </div>
                </>
              )}

              {activeId === 'ocupo' && (
                <>
                  <div className="deduction-list">
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Site da pousada (18 out)</span>
                      <span className="deduction-row__value">
                        {ocupoBooked ? 'Vendida por Pix' : 'Disponível'}
                      </span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Booking e Airbnb (iCal 5 min)</span>
                      <span className="deduction-row__value">
                        {ocupoBooked ? 'Bloqueada automaticamente' : 'Aberta'}
                      </span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Atendimento WhatsApp</span>
                      <span
                        className="deduction-row__value"
                        style={{ color: ocupoBooked ? 'var(--accent)' : '#9cc46b' }}
                      >
                        {ocupoBooked ? 'Indisponível no mesmo instante' : 'Disponível'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="sim-btn"
                      onClick={() => setOcupoBooked((v) => !v)}
                    >
                      {ocupoBooked ? 'Liberar diária de 18 out' : 'Reservar diária de 18 out'}
                    </button>
                  </div>
                </>
              )}

              {activeId === 'fluxia' && (
                <>
                  <div className="deduction-list">
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Entrada no WhatsApp</span>
                      <span className="deduction-row__value">
                        {fluxiaHandoff ? 'Negociação de 5 filiais' : 'Consulta de prazo e estoque'}
                      </span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Resposta do painel</span>
                      <span
                        className="deduction-row__value"
                        style={{ color: fluxiaHandoff ? 'var(--accent)' : '#9cc46b' }}
                      >
                        {fluxiaHandoff
                          ? 'Transferido para atendente humano'
                          : 'Respondido com regras da empresa'}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                    <button
                      type="button"
                      className={`sim-btn ${!fluxiaHandoff ? 'is-active' : ''}`}
                      onClick={() => setFluxiaHandoff(false)}
                    >
                      Consulta padrão
                    </button>
                    <button
                      type="button"
                      className={`sim-btn ${fluxiaHandoff ? 'is-active' : ''}`}
                      onClick={() => setFluxiaHandoff(true)}
                    >
                      Escalar para humano
                    </button>
                  </div>
                </>
              )}

              {activeId === 'publisher' && (
                <>
                  <div className="deduction-list">
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Pauta móvel</span>
                      <span className="deduction-row__value">Reels + primeiro comentário</span>
                    </div>
                    <div className="deduction-row is-done">
                      <span className="deduction-row__label">Status da peça</span>
                      <span
                        className="deduction-row__value"
                        style={{ color: pubApproved ? '#9cc46b' : 'var(--accent)' }}
                      >
                        {pubApproved ? 'Agendado no Instagram e LinkedIn' : 'Aguardando aprovação'}
                      </span>
                    </div>
                  </div>

                  <div>
                    <button
                      type="button"
                      className="sim-btn"
                      onClick={() => setPubApproved((v) => !v)}
                    >
                      {pubApproved ? 'Voltar para revisão' : 'Aprovar pelo celular'}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
