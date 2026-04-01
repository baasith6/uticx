import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Shield } from 'lucide-react';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.2 
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="about-section pt-10 pb-10">
      <div className="container">
        <div className="section-header">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">The <span className="text-gradient">UTICx</span> Standard</h2>
            <p className="section-subtitle">
              We engineer uncompromising software products that define industry benchmarks. Quality, performance, and security are not just features—they are our foundation.
            </p>
          </motion.div>
        </div>

        <motion.div 
          className="features-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div className="feature-card glass-panel" variants={itemVariants}>
            <div className="icon-wrapper icon-cyan">
              <Zap size={28} />
            </div>
            <h3>Unmatched Performance</h3>
            <p>Our architecture is designed for scale and zero latency. We optimize every byte to ensure lightning-fast operations for your enterprise.</p>
          </motion.div>

          <motion.div className="feature-card glass-panel" variants={itemVariants}>
            <div className="icon-wrapper icon-purple">
              <Shield size={28} />
            </div>
            <h3>Bank-Grade Security</h3>
            <p>Protecting your data is paramount. Our proprietary software integrates military-grade encryption and complies with the strictest global security protocols.</p>
          </motion.div>

          <motion.div className="feature-card glass-panel" variants={itemVariants}>
            <div className="icon-wrapper icon-cyan">
              <Target size={28} />
            </div>
            <h3>Precision Engineering</h3>
            <p>We build with pixel-perfect intent. From the user interface down to the backend infrastructure, every element serves a distinct, optimized purpose.</p>
          </motion.div>
        </motion.div>
      </div>

      <style>{`
        .about-section {
          padding-top: 8rem;
          padding-bottom: 6rem;
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 5rem;
          max-width: 800px;
          margin-left: auto;
          margin-right: auto;
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .section-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .feature-card {
          padding: 2.5rem;
          transition: transform var(--transition-normal);
        }

        .feature-card:hover {
          transform: translateY(-10px);
          border-color: var(--accent-cyan);
          box-shadow: 0 10px 40px rgba(0, 243, 255, 0.1);
        }

        .icon-wrapper {
          width: 60px;
          height: 60px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
        }

        .icon-cyan {
          background: rgba(0, 243, 255, 0.1);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 243, 255, 0.2);
        }

        .icon-purple {
          background: rgba(157, 78, 221, 0.1);
          color: var(--accent-purple);
          border: 1px solid rgba(157, 78, 221, 0.2);
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .feature-card p {
          color: var(--text-secondary);
          line-height: 1.7;
          font-size: 0.95rem;
        }

        @media (max-width: 992px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 2.5rem;
          }
          .features-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
