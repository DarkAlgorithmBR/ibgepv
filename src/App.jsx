import { useEffect, useState } from 'react';
import { CalendarDays, Check, ChevronDown, CircleHelp, FileCheck2, Layers3, ShieldCheck } from 'lucide-react';
import { content } from './content.js';
import { comercial } from './comercial.js';
import { getDaysUntilExam } from './examCountdown.js';

function CTA({ href = '#oferta', children = 'QUERO CONHECER A OFERTA' }) {
  return <a className="btn" href={href}>{children}<span aria-hidden="true">→</span></a>;
}

function SectionTitle({ eyebrow, title, lead }) {
  return <header className="section-title">
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {lead && <p className="section-lead">{lead}</p>}
  </header>;
}

function ProductImage({ src, alt, className = '', eager = false }) {
  return <img className={`product-image ${className}`} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

const mockupSrc = './assets/mockup-atlas-transparent.png';

function ExamCountdown() {
  const [days, setDays] = useState(() => getDaysUntilExam());

  useEffect(() => {
    const interval = window.setInterval(() => setDays(getDaysUntilExam()), 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return <div className="countdown-banner" aria-label="Contagem até a prova de 31 de janeiro de 2027">
    <div className="countdown-inner">
      <CalendarDays size={26} aria-hidden="true" />
      {days > 0 ? <><span>FALTAM</span><strong>{days} <small>{days === 1 ? 'DIA' : 'DIAS'}</small></strong><span>PARA A PROVA</span></> :
        days === 0 ? <strong>A PROVA É HOJE</strong> : <strong>DATA DA PROVA</strong>}
      <time dateTime="2027-01-31">31 DE JANEIRO DE 2027</time>
    </div>
  </div>;
}

function App() {
  const bonusCount = content.bonuses.length;
  return <>
  <main>
    <ExamCountdown />
    <section className="hero" aria-labelledby="hero-title">
      <div className="content content--880 hero-flow">
        <p className="hero-pill"><span aria-hidden="true" />{content.hero.badge}</p>
        <h1 id="hero-title">{content.hero.headline}</h1>
        <figure className="hero-media"><ProductImage src={mockupSrc} alt="Mockup do Atlas Visual da Aprovação com capa e cinco mapas" eager /><figcaption>Mockup ilustrativo. Veja os cinco mapas originais em tamanho completo logo abaixo.</figcaption></figure>
        <p className="hero-sub">{content.hero.subtitle}</p>
        <CTA href="#previas">{content.hero.cta}</CTA>
        <ul className="hero-bullets">{content.hero.bullets.map(item => <li key={item}><Check size={19} aria-hidden="true" />{item}</li>)}</ul>
        <p className="hero-amplitude">{content.hero.amplitude}</p>
      </div>
    </section>

    <section className="section pain-section"><div className="content content--980 section-flow">
      <SectionTitle title={content.pain.title} lead={content.pain.lead} />
      <ul className="pain-grid">{content.pain.items.map((item,index) => <li key={item}><span aria-hidden="true">0{index + 1}</span>{item}</li>)}</ul>
      <p className="bridge">{content.pain.bridge}</p>
    </div></section>

    <section className="section section--tint gallery" id="previas"><div className="content content--1180 section-flow">
      <SectionTitle eyebrow="PRÉVIAS DO MATERIAL" title={content.gallery.title} lead={content.gallery.lead} />
      <div className="gallery-grid" role="region" aria-label="Cinco mapas reais do Atlas Visual" tabIndex={0}>{content.gallery.slots.map(item => <figure className="gallery-card" key={item.src}><a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Abrir ${item.title} em tamanho completo`}><ProductImage src={item.src} alt={item.title} /></a><figcaption>{item.title}</figcaption></figure>)}</div>
      <p className="gallery-hint">Deslize para ver todos os mapas. Toque em uma página para ampliar.</p>
    </div></section>

    <section className="section mechanism"><div className="content content--1120 section-flow">
      <SectionTitle eyebrow="COMO USAR" title={content.mechanism.title} lead={content.mechanism.lead} />
      <div className="mechanism-layout"><ProductImage src="./assets/mapa-01.png" alt="Mapa visual 01: O IBGE e o 12º Censo Agropecuário, Florestal e Aquícola" className="mechanism-image" /><ol className="mechanism-list">{content.mechanism.steps.map(item => <li key={item.title}><span>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol></div>
      <p className="mechanism-close">{content.mechanism.close}</p><CTA />
    </div></section>

    <section className="section mid-pitch"><div className="content content--1040 mid-pitch-grid">
      <figure className="mid-pitch-media"><ProductImage src={mockupSrc} alt="Mockup do Atlas Visual da Aprovação" /><figcaption>Prévia visual da coleção</figcaption></figure>
      <div className="mid-pitch-copy"><p className="eyebrow">REVISÃO POR ASSUNTO</p><h2>{content.pitch.title}</h2><p>{content.pitch.text}</p><CTA /></div>
    </div></section>

    <section className="section audiences"><div className="content content--1040 section-flow">
      <SectionTitle title={content.audiences.title} lead={content.audiences.lead} />
      <ul className="audience-grid">{content.audiences.items.map(([title,text]) => <li key={title}><Check size={19} aria-hidden="true" /><div><h3>{title}</h3><p>{text}</p></div></li>)}</ul>
    </div></section>

    <section className="section section--tint receive"><div className="content content--1000 section-flow">
      <SectionTitle title={content.benefits.title} lead={content.benefits.lead} />
      <ProductImage src={mockupSrc} alt="Mockup da coleção Atlas Visual com cinco mapas em destaque" className="receive-image" />
      <article className="receive-card"><p className="access-badge">{content.mapCount} MAPAS VISUAIS + {bonusCount} BÔNUS</p><h3>{content.productName}</h3><ul>{content.benefits.items.map(item => <li key={item}><Check size={19} aria-hidden="true" /><span>{item}</span></li>)}</ul></article>
    </div></section>

    <section className="section bonuses"><div className="content content--1080 section-flow">
      <SectionTitle eyebrow="MATERIAIS COMPLEMENTARES" title={content.bonusesTitle} lead={content.bonusesLead} />
      <div className="bonus-grid">{content.bonuses.map((bonus,index) => <article className="bonus-card" key={bonus.title}><div className="bonus-art"><a href={bonus.image} target="_blank" rel="noopener noreferrer" aria-label={`Ampliar mockup do bônus ${index + 1}: ${bonus.title}`}><ProductImage src={bonus.image} alt={`Mockup ilustrativo de ${bonus.title}`} /></a></div><div className="bonus-card-body"><p className="bonus-label">BÔNUS 0{index + 1}</p><h3>{bonus.title}</h3><p>{bonus.text}</p><div className="bonus-gain"><Check size={18} aria-hidden="true" /><span>{bonus.gain}</span></div></div></article>)}</div>
      <p className="reserved-note">Mockups ilustrativos dos bônus previstos no plano completo.</p>
    </div></section>

    <section className="section offer" id="oferta"><div className="content content--720 section-flow">
      <SectionTitle eyebrow="SUA OFERTA" title="Tudo o que será liberado para você" lead="Conheça a composição prevista do Atlas. Os detalhes comerciais ainda podem ser atualizados." />
      <div className="value-stack"><p>CONTEÚDO DO PLANO COMPLETO</p><ul>{content.offer.items.map(item => <li key={item}><span>{item}</span><strong>Incluído</strong></li>)}</ul></div>
      <article className="plan-card"><p className="plan-badge">{content.mapCount} MAPAS + {bonusCount} BÔNUS</p><p className="plan-kicker">PLANO COMPLETO</p><h3>{content.productName}</h3>
        <ProductImage src={mockupSrc} alt="Mockup do plano completo do Atlas Visual" className="plan-image" />
        <ul className="plan-included">{content.offer.items.map(item => <li key={item}><Check size={19} aria-hidden="true" />{item}</li>)}</ul>
        <div className="price"><small>Pagamento único</small><strong>{comercial.price}</strong></div>
        <button className="btn btn--disabled" type="button" disabled aria-describedby="checkout-status">Link de compra a inserir<span aria-hidden="true">→</span></button>
        <p className="checkout-status" id="checkout-status">O checkout será conectado quando você confirmar o endereço.</p>
        <div className="payment-trust"><span><ShieldCheck size={18} aria-hidden="true" />Garantia informada: {comercial.guaranteeDays} dias</span><span><FileCheck2 size={18} aria-hidden="true" />Material digital</span></div>
      </article>
    </div></section>

    <section className="section purchase-safety"><div className="content content--1000 safety-layout">
      <article className="guarantee-card"><ShieldCheck size={46} aria-hidden="true" /><h2>Garantia de {comercial.guaranteeDays} dias</h2><p>{comercial.guaranteeText}</p></article>
      <aside className="safety-note"><CircleHelp size={29} aria-hidden="true" /><div><h3>Material independente</h3><p>{content.disclaimer}</p></div></aside>
    </div></section>

    <section className="section section--tint access-steps"><div className="content content--980 section-flow">
      <SectionTitle title="Como funciona depois da compra" />
      <ol className="steps-grid">{content.steps.map((item,index) => <li key={item.title}><span>{index + 1}</span><Layers3 size={28} aria-hidden="true" /><h3>{item.title}</h3><p>{item.text}</p></li>)}</ol><CTA />
    </div></section>

    <section className="section faq"><div className="content content--780 section-flow">
      <SectionTitle title="Perguntas frequentes" />
      <div className="faq-list">{content.faqs.map(([question,answer]) => <details key={question}><summary>{question}<ChevronDown size={19} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div>
    </div></section>

    <section className="closing"><div className="content content--780 closing-inner"><p className="eyebrow">SUA PRÓXIMA REVISÃO</p><h2>{content.hero.headline}</h2><p>{content.closing}</p><CTA /><small>{content.closingNote}</small></div></section>
  </main>
  <footer className="footer"><div className="footer-inner">
    <p>{content.productName}</p>
    <p>{content.disclaimer}</p>
    <p>Suporte: {comercial.supportEmail}</p>
    <p>{comercial.company}</p>
    <p>Termos de uso: [link a incluir] · Privacidade: [link a incluir]</p>
  </div></footer>
  </>;
}

export default App;
