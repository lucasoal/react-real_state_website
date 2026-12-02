import { Link } from 'react-router-dom';
import ContactCard from '../components/ContactCard';

export default function Contact() {
  return (
    <main>
      <section className="page-title">
        <p className="crumbs"><Link to="/">IMOB</Link> · Contato</p>
        <h1>Vamos <span className="italic">conversar</span></h1>
        <p>Dúvidas sobre um imóvel, condições comerciais ou agendamento de visitas? Fale com nossa equipe.</p>
      </section>

      <section className="section">
        <div className="offices">
          <ContactCard
            role="Atendimento Comercial"
            name="Equipe de Vendas"
            phone="+55 (00) 00000-0000"
            phoneRaw="5500000000000"
            whatsappText="Olá! Gostaria de mais informações sobre os imóveis disponíveis."
          />
          <ContactCard
            role="Consultoria e Portfólio"
            name="Central de Atendimento"
            phone="+55 (00) 00000-0000"
            phoneRaw="5500000000000"
            whatsappText="Olá! Preciso de auxílio para encontrar um imóvel com o meu perfil."
          />
        </div>
      </section>
    </main>
  );
}