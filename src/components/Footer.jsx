import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="inner">
                <div className="footer-top">
                    <div>
                        <Link className="brand" to="/">
                            <span>IMOB</span>
                        </Link>
                        <p className="footer-note">Plataforma demonstrativa de catálogo imobiliário com foco em curadoria de imóveis, plantas e atendimento consultivo.</p>
                    </div>
                    <div>
                        <p className="footer-heading">Informações</p>
                        <ul>
                            <li><Link to="/about">Sobre</Link></li>
                            <li><Link to="/contact">Contato</Link></li>
                        </ul>
                    </div>
                    <div>
                        <p className="footer-heading">Portfólio</p>
                        <ul>
                            <li><Link to="/listings">Imóveis</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Portfólio Imobiliário</p>
                    <p>Atendimento Nacional · Brasil</p>
                </div>
            </div>
        </footer>
    );
}