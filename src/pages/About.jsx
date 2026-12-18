import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main>
      <section className="page-title">
        <p className="crumbs"><Link to="/">IMOB</Link> · Sobre</p>
        <h1>A <span className="italic">proposta</span></h1>
        <p>Atendimento consultivo. Curadoria de imóveis. Uma jornada segura e transparente.</p>
      </section>

      <section className="about-story">
        <p>Esta plataforma apresenta uma seleção de imóveis residenciais e empreendimentos de médio e alto padrão, com informações detalhadas, plantas, localização e atendimento especializado para compra, venda e locação.</p>
        <p><span className="italic">Cada imóvel representa uma decisão importante de moradia ou investimento.</span> Por isso, estruturamos os dados e o atendimento para oferecer clareza em todas as etapas, da comparação de opções até o fechamento do negócio.</p>
      </section>

      <section className="section">
        <header className="section-head">
          <span className="eyebrow">Quem está por trás</span>
          <h2>Equipe de <span className="italic">atendimento.</span></h2>
        </header>
        <div className="team-grid">
          <div className="team-member">
            <img src={`${import.meta.env.BASE_URL}assets/img/about.svg`} alt="Corretor Responsável" />
            <h3>Nome Sobrenome</h3>
            <span>Especialista Imobiliário</span>
          </div>
          <div className="team-member">
            <img src={`${import.meta.env.BASE_URL}assets/img/about.svg`} alt="Consultor de Portfólio" />
            <h3>Nome Sobrenome</h3>
            <span>Consultoria e Atendimento</span>
          </div>
        </div>
      </section>

      <section className="advisor">
        <blockquote>
          <q>Uma boa decisão imobiliária nasce de informações claras, análise criteriosa do perfil de cada cliente e acompanhamento próximo em todas as fases da negociação.</q>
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