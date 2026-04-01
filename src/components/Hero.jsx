import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-background">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="grid-overlay"></div>
      </div>
      
      <div className="container hero-container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="badge">Award-Winning Software</span>
            <h1 className="hero-title">
              Empowering the <br/>
              <span className="text-gradient">Digital Frontier</span>
            </h1>
            <p className="hero-subtitle">
              UTICx develops state-of-the-art enterprise software solutions. We build the architecture of tomorrow, delivering unmatched performance and unforgettable user experiences.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">
                Explore Solutions <ArrowRight size={18} />
              </a>
              <a href="#products" className="btn btn-outline">
                View Products
              </a>
            </div>
          </motion.div>
        </div>
        
        <div className="hero-visual">
          <motion.div 
            className="glass-panel abstract-shape"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            whileHover={{ scale: 1.02, rotateY: 5 }}
          >
            <div className="shape-inner">
              <div className="code-line w-75"></div>
              <div className="code-line w-50"></div>
              <div className="code-line w-100"></div>
              <div className="code-line w-60 mt-4"></div>
              <div className="code-line w-80"></div>
              
              <div className="floating-badge">v 2.0.4</div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 80px; /* Offset for header */
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: -1;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.5;
          animation: float 20s infinite ease-in-out alternate;
        }

        .orb-1 {
          width: 500px;
          height: 500px;
          background: var(--accent-purple-glow);
          top: -100px;
          left: -100px;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: var(--accent-cyan-glow);
          bottom: 100px;
          right: -50px;
          animation-delay: -5s;
        }

        .grid-overlay {
          position: absolute;
          inset: 0;
          background-image: linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
          background-size: 40px 40px;
          mask-image: radial-gradient(circle at center, black, transparent 80%);
          -webkit-mask-image: radial-gradient(circle at center, black, transparent 80%);
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(157, 78, 221, 0.15);
          color: var(--accent-purple);
          border: 1px solid rgba(157, 78, 221, 0.3);
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .hero-title {
          font-size: 4.5rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -1.5px;
        }

        .hero-subtitle {
          font-size: 1.15rem;
          color: var(--text-secondary);
          max-width: 500px;
          margin-bottom: 2.5rem;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
        }

        .abstract-shape {
          height: 500px;
          position: relative;
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.4), rgba(11, 15, 25, 0.8));
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          transform: perspective(1000px) rotateY(-5deg);
        }

        .shape-inner {
          width: 100%;
          height: 100%;
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 2rem;
          position: relative;
        }

        .code-line {
          height: 12px;
          background: rgba(255,255,255,0.1);
          border-radius: 6px;
          margin-bottom: 1rem;
        }

        .w-75 { width: 75%; }
        .w-50 { width: 50%; }
        .w-100 { width: 100%; }
        .w-60 { width: 60%; }
        .w-80 { width: 80%; }
        .mt-4 { margin-top: 2rem; }

        .code-line:nth-child(1) { background: var(--accent-purple); width: 30%; }
        .code-line:nth-child(4) { background: var(--accent-cyan); width: 40%; }

        .floating-badge {
          position: absolute;
          bottom: 2rem;
          right: -1rem;
          background: var(--bg-tertiary);
          padding: 1rem 1.5rem;
          border-radius: 8px;
          font-family: var(--font-heading);
          font-weight: 700;
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 243, 255, 0.2);
          box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          animation: bounceFloat 3s ease-in-out infinite alternate;
        }

        @keyframes float {
          0% { transform: translate(0, 0); }
          100% { transform: translate(30px, -50px); }
        }

        @keyframes bounceFloat {
          0% { transform: translateY(0); }
          100% { transform: translateY(-15px); }
        }

        @media (max-width: 992px) {
          .hero-container {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 4rem;
          }
          .hero-title {
            font-size: 3.5rem;
          }
          .hero-subtitle {
            margin: 0 auto 2.5rem;
          }
          .hero-actions {
            justify-content: center;
          }
          .hero-visual {
            margin-top: 2rem;
          }
          .abstract-shape {
            height: 400px;
            transform: none;
          }
        }

        @media (max-width: 576px) {
          .hero-title {
            font-size: 2.5rem;
          }
          .hero-actions {
            flex-direction: column;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;
