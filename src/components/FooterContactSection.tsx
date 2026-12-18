import { FormEvent, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { BRAND } from '../data/efdesign';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function FooterContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [legalModal, setLegalModal] = useState<'privacidade' | 'termos' | null>(null);

  useEffect(() => {
    if (!legalModal) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLegalModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [legalModal]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Informe seu nome.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      next.email = 'Informe um e-mail válido.';
    }
    if (message.trim().length < 8) {
      next.message = 'Descreva em poucas palavras o que o sistema precisa resolver.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const whatsappBriefLink = `${BRAND.whatsappUrl}?text=${encodeURIComponent(
    `Olá! Sou ${name || 'cliente'} (${email}). Projeto: ${message}`
  )}`;

  const mailtoBriefLink = `mailto:${BRAND.email}?subject=${encodeURIComponent(
    `Briefing de projeto — ${name || 'EF/DESIGN'}`
  )}&body=${encodeURIComponent(`Nome: ${name}\nE-mail: ${email}\nWhatsApp: ${phone || 'não informado'}\n\nProjeto:\n${message}`)}`;

  return (
    <footer id="contato" className="site-footer">
      <div className="wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '16px 32px' }}>
          <span className="brand-ef" style={{ fontSize: 'clamp(3rem, 6vw, 4.5rem)' }} aria-hidden="true">
            ef
          </span>
          <h2 className="heading-lg" style={{ maxWidth: '20ch' }}>
            Conte qual operação o sistema precisa resolver.
          </h2>
        </div>

        <div className="footer-grid">
          <div style={{ display: 'grid', gap: 14, fontSize: 16 }}>
            <a href={BRAND.whatsappUrl} target="_blank" rel="noreferrer" className="text-link" style={{ width: 'fit-content' }}>
              <span>WhatsApp {BRAND.phoneDisplay}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
            <a href={`mailto:${BRAND.email}`} className="text-link" style={{ width: 'fit-content' }}>
              <span>{BRAND.email}</span>
            </a>
            <p style={{ color: 'var(--ink-muted)', marginTop: 4 }}>{BRAND.city}</p>
          </div>

          <div>
            {!submitted ? (
              <form className="underline-form" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="brief-name" className="field-label">
                    Seu nome
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    className="field-input"
                    placeholder="Ex.: Mariana Souza"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 20 }}>
                  <div>
                    <label htmlFor="brief-email" className="field-label">
                      E-mail
                    </label>
                    <input
                      id="brief-email"
                      type="email"
                      className="field-input"
                      placeholder="nome@empresa.com.br"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    {errors.email && <span className="field-error">{errors.email}</span>}
                  </div>

                  <div>
                    <label htmlFor="brief-phone" className="field-label">
                      WhatsApp (opcional)
                    </label>
                    <input
                      id="brief-phone"
                      type="tel"
                      className="field-input"
                      placeholder="(11) 98765-4321"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="brief-message" className="field-label">
                    Conte sobre o seu projeto
                  </label>
                  <textarea
                    id="brief-message"
                    rows={2}
                    className="field-input"
                    placeholder="ERP, loja headless, app nas lojas ou integração..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <div style={{ paddingTop: 8 }}>
                  <button type="submit" className="btn btn--primary">
                    <span>Enviar mensagem</span>
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </form>
            ) : (
              <div
                style={{
                  padding: 24,
                  borderRadius: 16,
                  border: '1px solid var(--accent)',
                  background: 'var(--surface)',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: 17 }}>Resumo pronto para envio</div>
                <p style={{ marginTop: 8, fontSize: 15, color: 'var(--ink-muted)' }}>
                  Esta página estática preparou os dados de {name}. Escolha por onde encaminhar agora:
                </p>
                <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                  <a href={whatsappBriefLink} target="_blank" rel="noreferrer" className="btn btn--primary">
                    Enviar no WhatsApp
                  </a>
                  <a href={mailtoBriefLink} className="btn btn--ghost">
                    Abrir no E-mail
                  </a>
                  <button type="button" className="btn btn--ghost" onClick={() => setSubmitted(false)}>
                    Editar
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 {BRAND.name}. Todos os direitos reservados.</span>

          <div style={{ display: 'flex', gap: 24 }}>
            <button
              type="button"
              className="text-link"
              style={{ background: 'transparent', borderTop: 0, borderLeft: 0, borderRight: 0, cursor: 'pointer', minHeight: 36, fontSize: 13.5 }}
              onClick={() => setLegalModal('privacidade')}
            >
              Privacidade
            </button>
            <button
              type="button"
              className="text-link"
              style={{ background: 'transparent', borderTop: 0, borderLeft: 0, borderRight: 0, cursor: 'pointer', minHeight: 36, fontSize: 13.5 }}
              onClick={() => setLegalModal('termos')}
            >
              Termos de uso
            </button>
          </div>
        </div>
      </div>

      {legalModal &&
        createPortal(
          <div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={legalModal === 'privacidade' ? 'Política de privacidade' : 'Termos de uso'}
            onClick={() => setLegalModal(null)}
          >
            <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                <span style={{ fontSize: 14, color: 'var(--accent)', fontWeight: 500 }}>
                  {legalModal === 'privacidade' ? 'LGPD · Versão curta' : 'Termos de uso'}
                </span>
                <button
                  type="button"
                  className="btn btn--ghost"
                  style={{ minHeight: 36, padding: '0 14px', fontSize: 13.5 }}
                  onClick={() => setLegalModal(null)}
                >
                  <X size={14} aria-hidden="true" />
                  <span>Fechar</span>
                </button>
              </div>

              {legalModal === 'privacidade' ? (
                <div style={{ display: 'grid', gap: 12, fontSize: 15, lineHeight: 1.6 }}>
                  <h3 style={{ fontSize: 22 }}>Política de privacidade</h3>
                  <p>
                    Os dados informados em contato servem exclusivamente para responder sobre o seu projeto de sistema,
                    aplicativo ou site.
                  </p>
                  <p style={{ color: 'var(--ink-muted)' }}>
                    Nos produtos com integração OAuth (como o EF Publisher), tokens são protegidos com criptografia
                    AES-256-GCM e desconexão imediata. Solicitações de exclusão são atendidas via {BRAND.email} em
                    até 15 dias corridos.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'grid', gap: 12, fontSize: 15, lineHeight: 1.6 }}>
                  <h3 style={{ fontSize: 22 }}>Termos de uso</h3>
                  <p>
                    Este site apresenta os serviços de software, plataformas próprias, aplicativos e sites da EF/DESIGN
                    ({BRAND.city}).
                  </p>
                  <p style={{ color: 'var(--ink-muted)' }}>
                    Respostas automatizadas assistidas por IA seguem as regras de cada empresa com supervisão humana.
                  </p>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </footer>
  );
}
