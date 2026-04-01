import React from 'react';
import { motion } from 'framer-motion';
import { Server, Database, Cloud, Code } from 'lucide-react';

const products = [
  {
    id: 1,
    title: "OmniCore Framework",
    description: "A comprehensive backend framework designed for multi-tenant SaaS applications, offering built-in auth, rate limiting, and zero-downtime deployments.",
    icon: <Server size={32} />,
    color: "var(--accent-cyan)"
  },
  {
    id: 2,
    title: "DataVault Analytics",
    description: "Real-time data ingestion pipeline with predictive ML capabilities. Turn your unstructured data into actionable intelligence in milliseconds.",
    icon: <Database size={32} />,
    color: "var(--accent-purple)"
  },
  {
    id: 3,
    title: "UTICx Cloud Sync",
    description: "P2P distributed ledger technology ensuring your edge nodes stay perfectly synchronized regardless of network latency.",
    icon: <Cloud size={32} />,
    color: "var(--text-primary)"
  },
  {
    id: 4,
    title: "Nexus API Gateway",
    description: "The ultimate edge proxy. Manage, monitor, and monetize your APIs with a dashboard that feels like magic.",
    icon: <Code size={32} />,
    color: "var(--accent-cyan)"
  }
];

const Products = () => {
  return (
    <section id="products" className="products-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="badge">Ecosystem</span>
          <h2 className="section-title">Our <span className="text-gradient">Products</span></h2>
          <p className="section-subtitle">
            Enterprise-grade tools built to accelerate your development lifecycle and scale linearly with your success.
          </p>
        </motion.div>

        <div className="products-grid">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              className="product-card glass-panel"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                y: -10, 
                boxShadow: `0 20px 40px -10px ${product.color === 'var(--text-primary)' ? 'rgba(255,255,255,0.1)' : product.color.replace(')', ', 0.2)').replace('var(', '').replace(')', '')}` 
              }}
            >
              <div className="product-icon" style={{ color: product.color }}>
                {product.icon}
              </div>
              <h3 className="product-title">{product.title}</h3>
              <p className="product-description">{product.description}</p>
              
              <div className="product-action">
                <a href="#contact" className="learn-more">
                  Learn More <span>→</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .products-section {
          padding: 6rem 0;
          background: linear-gradient(180deg, var(--bg-primary) 0%, var(--bg-secondary) 100%);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }

        .badge {
          display: inline-block;
          padding: 0.4rem 1.2rem;
          background: rgba(0, 243, 255, 0.1);
          color: var(--accent-cyan);
          border: 1px solid rgba(0, 243, 255, 0.2);
          border-radius: 50px;
          font-size: 0.8rem;
          font-weight: 700;
          margin-bottom: 1rem;
          text-transform: uppercase;
          letter-spacing: 2px;
        }

        .section-title {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2rem;
        }

        .product-card {
          padding: 3rem;
          display: flex;
          flex-direction: column;
          height: 100%;
          border: 1px solid rgba(255,255,255,0.08);
          background: linear-gradient(145deg, rgba(30, 41, 59, 0.3), rgba(11, 15, 25, 0.6));
          position: relative;
          overflow: hidden;
        }

        .product-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: var(--accent-cyan);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.4s ease;
        }

        .product-card:hover::before {
          transform: scaleX(1);
        }

        .product-icon {
          background: rgba(255, 255, 255, 0.03);
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 20px;
          margin-bottom: 2rem;
        }

        .product-title {
          font-size: 1.75rem;
          margin-bottom: 1rem;
          font-weight: 700;
        }

        .product-description {
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
          flex-grow: 1;
        }

        .product-action {
          margin-top: auto;
        }

        .learn-more {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-primary);
          font-weight: 600;
          font-size: 0.95rem;
        }

        .learn-more span {
          transition: transform var(--transition-fast);
        }

        .learn-more:hover {
          color: var(--accent-cyan);
        }

        .learn-more:hover span {
          transform: translateX(5px);
        }

        @media (max-width: 992px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          
          .product-card {
            padding: 2rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Products;
