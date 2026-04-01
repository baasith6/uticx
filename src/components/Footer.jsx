import React from 'react';
import { MessageCircle, ArrowRight, Terminal, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-col brand-col">
            <h2 className="logo">UTICx</h2>
            <p className="description">
              Pioneering the next generation of intelligent software solutions for enterprises worldwide.
            </p>
            <div className="socials">
              <a href="#" aria-label="Social 1"><MessageCircle size={20} /></a>
              <a href="#" aria-label="Social 2"><Globe size={20} /></a>
              <a href="#" aria-label="Social 3"><Terminal size={20} /></a>
            </div>
          </div>

          {/* Links */}
          <div className="footer-col">
            <h3 className="col-title">Company</h3>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#careers">Careers</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#blog">Blog</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="col-title">Products</h3>
            <ul>
              <li><a href="#">Enterprise Suite</a></li>
              <li><a href="#">Cloud Sync</a></li>
              <li><a href="#">Data Analytics AI</a></li>
              <li><a href="#">Security Core</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col newsletter-col">
            <h3 className="col-title">Stay Updated</h3>
            <p>Subscribe to our newsletter for the latest product updates and tech news.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" required />
              <button type="submit" className="submit-btn" aria-label="Subscribe">
                <ArrowRight size={20} />
              </button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} UTICx. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          background-color: var(--bg-secondary);
          padding: 5rem 0 2rem;
          margin-top: 5rem;
          border-top: 1px solid var(--border-glass);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .footer .logo {
          font-family: var(--font-heading);
          font-size: 2rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 1rem;
        }

        .footer .logo::after {
          content: '.';
          color: var(--accent-cyan);
        }

        .brand-col .description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }

        .socials {
          display: flex;
          gap: 1rem;
        }

        .socials a {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          transition: all var(--transition-normal);
        }

        .socials a:hover {
          background: var(--accent-cyan);
          color: var(--text-inverted);
          transform: translateY(-3px);
        }

        .col-title {
          font-size: 1.1rem;
          color: var(--text-primary);
          margin-bottom: 1.5rem;
        }

        .footer-col ul {
          list-style: none;
        }

        .footer-col ul li {
          margin-bottom: 0.75rem;
        }

        .footer-col ul li a {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .newsletter-col p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }

        .newsletter-form {
          display: flex;
          position: relative;
        }

        .newsletter-form input {
          width: 100%;
          padding: 0.75rem 3rem 0.75rem 1rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: rgba(0, 0, 0, 0.2);
          color: var(--text-primary);
          font-family: var(--font-body);
        }

        .newsletter-form input:focus {
          outline: none;
          border-color: var(--accent-cyan);
        }

        .submit-btn {
          position: absolute;
          right: 8px;
          top: 50%;
          transform: translateY(-50%);
          background: var(--accent-purple);
          color: white;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 6px;
          transition: background var(--transition-fast);
        }

        .submit-btn:hover {
          background: var(--accent-cyan);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        .legal-links {
          display: flex;
          gap: 1.5rem;
        }

        .legal-links a {
          color: var(--text-secondary);
        }

        @media (max-width: 992px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
          .brand-col {
            grid-column: span 2;
          }
        }

        @media (max-width: 576px) {
          .footer-grid {
            grid-template-columns: 1fr;
          }
          .brand-col {
            grid-column: span 1;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;
