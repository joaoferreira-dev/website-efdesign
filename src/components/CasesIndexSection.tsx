import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRODUCTION_CASES } from '../data/efdesign';

export function CasesIndexSection() {
  const [openId, setOpenId] = useState<string>('episo');

  return (
    <section id="cases" className="section" aria-labelledby="cases-heading">
      <div className="wrap">
        <h2 id="cases-heading" className="heading-lg">
          Projetos em operação.
        </h2>

        <ul className="cases-list">
          {PRODUCTION_CASES.map((item) => {
            const isOpen = openId === item.id;
            return (
              <li key={item.id} className="case-item">
                <button
                  type="button"
                  className="case-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? '' : item.id)}
                >
                  <span style={{ fontWeight: 600, fontSize: 17 }}>{item.client}</span>
                  <span style={{ fontSize: 15.5, color: isOpen ? 'var(--ink)' : 'var(--ink-muted)' }}>
                    {item.outcome}
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--accent)' }}>{isOpen ? '−' : '+'}</span>
                </button>

                {isOpen && (
                  <div className="case-detail">
                    <p>{item.detail}</p>
                    <div style={{ marginTop: 12 }}>
                      <a href={item.url} target="_blank" rel="noreferrer" className="text-link">
                        <span>Visitar projeto</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
