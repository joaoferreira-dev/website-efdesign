import { ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/efdesign';

export function HeroSection() {
  return (
    <section id="inicio" className="hero-section" aria-labelledby="hero-heading">
      <div className="wrap">
        <div className="hero-inner">
          <h1 id="hero-heading" className="heading-xl hero-rise">
            Sistemas sob medida, produtos próprios e apps.
          </h1>

          <p className="hero-lead hero-rise hero-rise-1">
            Desenvolvemos software em São Paulo desde os anos 2000, com agentes de IA e revisão humana em cada
            entrega.
          </p>

          <div className="hero-actions hero-rise hero-rise-2">
            <a href="#contato" className="btn btn--primary">
              Falar sobre seu sistema
            </a>

            <a
              href={BRAND.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              <span>WhatsApp {BRAND.phoneDisplay}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
