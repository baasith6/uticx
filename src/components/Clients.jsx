import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  "Acme Corp", "TechFlow Inc", "GlobalData", "Syntax Systems", 
  "Nexus Digital", "Vertex Solutions", "Quantum Paradigm"
];

const Clients = () => {
  return (
    <section id="clients" className="clients-section">
      <div className="container">
        <div className="clients-header">
          <p className="trusted-by">Trusted by industry leaders worldwide</p>
        </div>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-container">
          <motion.div 
            className="marquee-content"
            animate={{ x: [0, -1035] }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 25,
                ease: "linear",
              },
            }}
          >
            {[...clients, ...clients, ...clients].map((client, index) => (
              <div key={index} className="client-logo">
                {client}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      <style>{`
        .clients-section {
          padding: 4rem 0;
          background: var(--bg-tertiary);
          border-top: 1px solid var(--border-glass);
          border-bottom: 1px solid var(--border-glass);
        }

        .clients-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .trusted-by {
          font-family: var(--font-heading);
          color: var(--text-secondary);
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.85rem;
          font-weight: 600;
        }

        .marquee-wrapper {
          position: relative;
          max-width: 100vw;
          overflow: hidden;
          padding: 1rem 0;
        }

        .marquee-wrapper::before,
        .marquee-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          width: 150px;
          height: 100%;
          z-index: 2;
        }

        .marquee-wrapper::before {
          left: 0;
          background: linear-gradient(to right, var(--bg-tertiary) 0%, transparent 100%);
        }

        .marquee-wrapper::after {
          right: 0;
          background: linear-gradient(to left, var(--bg-tertiary) 0%, transparent 100%);
        }

        .marquee-container {
          display: flex;
          overflow: hidden;
        }

        .marquee-content {
          display: flex;
          align-items: center;
          gap: 4rem;
          white-space: nowrap;
          /* 1035px is approximate width of one set of clients */
        }

        .client-logo {
          font-family: var(--font-heading);
          font-size: 1.75rem;
          font-weight: 800;
          color: rgba(255, 255, 255, 0.15);
          transition: color var(--transition-normal);
        }

        .client-logo:hover {
          color: var(--text-primary);
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
        }

        @media (max-width: 768px) {
          .client-logo {
            font-size: 1.5rem;
          }
          .marquee-content {
            gap: 2.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Clients;
