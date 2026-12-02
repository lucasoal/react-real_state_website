import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
    const location = useLocation();

    useEffect(() => {
        document.body.style.overflow = '';
    }, [location.pathname]);

    return (
        <>
            <header className={`site-header ${location.pathname !== '/' ? 'is-solid' : ''}`}>
                <Link className="brand" to="/"><span>IMOB</span></Link>

                <nav className="site-nav" aria-label="Main">
                    <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
                    <Link to="/listings" className={location.pathname === '/listings' ? 'active' : ''}>Portfólio</Link>
                    <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>Sobre</Link>
                </nav>

                <div className="header-cta">
                    <Link className="btn btn-ghost" to="/contact">Contato</Link>
                </div>
            </header>

            <nav className={`mobile-bottom-nav ${location.pathname !== '/' ? 'is-solid' : ''}`} aria-label="Mobile Navigation">
                <Link to="/" className={location.pathname === '/' ? 'active' : ''}>
                    <span className="material-icons" style={{ fontSize: '2rem' }}>home</span>
                </Link>
                <Link to="/listings" className={location.pathname === '/listings' ? 'active' : ''}>
                    <span className="material-icons" style={{ fontSize: '2rem' }}>apartment</span>
                </Link>
                <Link to="/contact" className={location.pathname === '/contact' ? 'active' : ''}>
                    <span className="material-icons" style={{ fontSize: '2rem' }}>call</span>
                </Link>
                <Link to="/about" className={location.pathname === '/about' ? 'active' : ''}>
                    <span className="material-icons" style={{ fontSize: '2rem' }}>info</span>
                </Link>
            </nav>
        </>
    );
}