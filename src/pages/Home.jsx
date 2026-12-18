import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';

export default function Home() {
  const [properties, setProperties] = useState([]);
  const availableCount = properties.filter(p => p.price && !p.price.includes('Indisponível')).length;
  const aptoCount = properties.filter(p => p.price && p.type.includes('Apartamento') && p.price.includes('Sob Consulta')).length;
  const casaCount = properties.filter(p => p.price && p.type.includes('Residência') && p.price.includes('Sob Consulta')).length;

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}properties.json`)
      .then(res => res.json())
      .then(data => setProperties(data))
      .catch(err => console.error("Erro ao carregar imóveis na Home:", err));
  }, []);

  const featuredProperties = properties.slice(0, 3);

  return (
    <main>
      <section className="cinema-hero" aria-label="Boas-vindas">
        <div className="bg" aria-hidden="true">
          <img src={`${import.meta.env.BASE_URL}assets/img/hero.svg`} alt="" />
        </div>
        <div className="cinema-inner">
          <div>
            <p className="cinema-label">Portfólio Imobiliário · Seleção 2026</p>
            <h1 className="cinema-title">Imóveis de <span className="italic">alto padrão</span></h1>
            <p className="cinema-sub">Catálogo digital com opções residenciais, coberturas e empreendimentos selecionados com foco em localização, arquitetura e liquidez.</p>
            <div className="cinema-actions">
              <Link className="btn btn-brass" to="/listings">Ver imóveis</Link>
              <Link className="btn btn-ghost" to="/contact">Entre em contato</Link>
            </div>
          </div>
          <aside className="cinema-meta">
            <div className="cinema-meta-row"><small>Imóveis</small><strong>{properties.length} cadastrados</strong></div>
            <div className="cinema-meta-row"><small>Portfólio</small><strong>{availableCount} disponíveis</strong></div>
          </aside>
        </div>
        <p className="scroll-hint">Scroll</p>
      </section>

      <section className="section">
        <header className="section-head">
          <span className="eyebrow">Destaques do catálogo</span>
          <h2>Imóveis disponíveis no <span className="italic">portfólio</span></h2>
          <p className="section-lede">Uma seleção de unidades e empreendimentos em destaque</p>
        </header>

        <div className="listings-strip">
          {featuredProperties.length === 0 ? (
            <p style={{ textAlign: 'center', gridColumn: '1 / -1' }}>Carregando destaques...</p>
          ) : (
            featuredProperties.map(property => (
              <PropertyCard key={property.id} property={property} />
            ))
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <Link className="btn btn-link" to="/listings">Veja toda a lista</Link>
        </div>
      </section>

      <section className="stats" aria-label="Indicadores do catálogo">
        <div className="stat">
          <strong>{properties.length < 10 ? `0${properties.length}` : properties.length}</strong>
          <small>Imóveis no catálogo</small>
        </div>
        <div className="stat">
          <strong>{aptoCount}</strong>
          <small>Apartamentos em destaque</small>
        </div>
        <div className="stat">
          <strong>{casaCount}</strong>
          <small>Residências em destaque</small>
        </div>
        <div className="stat">
          <strong>100%</strong>
          <small>Atendimento consultivo</small>
        </div>
      </section>

      <section className="section">
        <div className="two-col">
          <img src={`${import.meta.env.BASE_URL}assets/img/about.svg`} alt="Consultor analisando plantas e projetos" />
          <div className="content">
            <span className="eyebrow">Nossa atuação</span>
            <h2><span>Curadoria e orientação.</span></h2>
            <p>Reunimos informações técnicas, plantas, metragem, características internas e infraestrutura de condomínio em um único ambiente para facilitar a comparação entre imóveis.</p>
            <p>O objetivo é oferecer uma experiência objetiva e transparente, apoiando o cliente na escolha do imóvel ideal e na condução da negociação.</p>
            <Link className="btn-link" to="/about">Sobre →</Link>
          </div>
        </div>
      </section>

      <section className="advisor">
        <blockquote>
          <q>Encontrar o imóvel certo começa com clareza nas informações e um atendimento alinhado ao seu objetivo.</q>
          <cite><strong>Equipe Comercial</strong> · Atendimento Imobiliário</cite>
        </blockquote>
      </section>

      <section className="closing">
        <span className="eyebrow">Contato</span>
        <h2>Vamos <span className="italic">conversar</span></h2>
        <Link className="btn btn-brass" to="/contact">Contato</Link>
      </section>
    </main>
  );
}