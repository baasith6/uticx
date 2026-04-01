import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="container header-container">
        <a href="#" className="logo">
          UTICx
        </a>

        <nav className={`nav-links ${mobileMenuOpen ? 'open' : ''}`}>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
          <a href="#products" onClick={() => setMobileMenuOpen(false)}>Products</a>
          <a href="#clients" onClick={() => setMobileMenuOpen(false)}>Clients</a>
          <a href="#contact" className="btn btn-primary" onClick={() => setMobileMenuOpen(false)}>Let's Talk</a>
        </nav>

        <button 
          className="mobile-toggle" 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} color="#F8F9FA" /> : <Menu size={24} color="#F8F9FA" />}
        </button>
      </div>
      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          transition: all var(--transition-normal);
          padding: 1.5rem 0;
        }

        .header.scrolled {
          padding: 1rem 0;
          border-radius: 0 0 16px 16px;
          border-top: none;
          background: var(--bg-glass-heavy);
        }

        .header-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 800;
          letter-spacing: -0.5px;
          color: var(--text-primary);
          position: relative;
        }
        
        .logo::after {
          content: '.';
          color: var(--accent-cyan);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
        }

        .nav-links a:not(.btn) {
          font-weight: 500;
          font-size: 0.95rem;
          position: relative;
        }

        .nav-links a:not(.btn)::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -4px;
          left: 0;
          background-color: var(--accent-cyan);
          transition: width var(--transition-normal);
        }

        .nav-links a:not(.btn):hover::after {
          width: 100%;
        }

        .mobile-toggle {
          display: none;
        }

        @media (max-width: 768px) {
          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            height: 100vh;
            width: 80%;
            max-width: 400px;
            background: var(--bg-secondary);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: right var(--transition-normal);
            box-shadow: -10px 0 30px rgba(0,0,0,0.5);
          }

          .nav-links.open {
            right: 0;
          }

          .mobile-toggle {
            display: block;
            z-index: 1001;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
