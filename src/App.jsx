import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Scene from './components/Scene';

gsap.registerPlugin(ScrollTrigger);

const productData = {
  datavault: {
    title: "DataVault Analytics",
    desc: "A massive, real-time particle storm simulation engine that structures terabytes of raw chaos into actionable intelligence. Built for enterprise data lakes.",
    features: [
      { title: "Zero-Latency Ingestion", text: "Process up to 10M events per second with an optimized Rust-based ingestion pipeline." },
      { title: "Predictive AI Modeling", text: "Automatically identifies irregular patterns and security threats before they materialize." },
      { title: "Interactive Graphing", text: "Manipulate node-link diagrams of complex datasets in full 60fps 3D space." }
    ]
  },
  nexus: {
    title: "Nexus Gateway",
    desc: "An edge-routing topographic network simulation predicting latency drops and redirecting payload packets at the speed of light.",
    features: [
      { title: "Global CDN Integration", text: "Deploys instances across 150+ edge locations automatically." },
      { title: "Quantum Encryption Protocol", text: "Payloads are wrapped in unbreakable quantum-resistant encryption headers." },
      { title: "Real-time Traffic Shaping", text: "Dynamically allocates bandwidth to critical regions under DDOS scenarios." }
    ]
  },
  omnicore: {
    title: "OmniCore Framework",
    desc: "A holographic architectural foundation designed for multi-tenant SaaS environments, providing a flexible, immutable backbone.",
    features: [
      { title: "Immutable State Architecture", text: "Every deployment acts as a completely isolated un-hackable state." },
      { title: "Automated Scaling", text: "Hooks directly into Kubernetes to spin up replica pods in under 120ms." },
      { title: "Universal Auth Module", text: "Handles OAuth, SAML, and biometric tokens effortlessly with zero configuration." }
    ]
  }
};

function App() {
  const mainRef = useRef();
  const titleRef = useRef();
  const marqueeRef = useRef();
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [activeProduct, setActiveProduct] = useState(null);
  
  // Terminal Form State
  const [queryState, setQueryState] = useState({ status: 'idle', logs: [] });
  const formRef = useRef();

  // Custom Cursor Logic
  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.classList.contains('interactive')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  // GSAP Scroll Animations
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Pinning the Hero Title
      gsap.to(titleRef.current, {
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top center",
          end: "bottom top",
          scrub: 1,
          pin: true,
        },
        opacity: 0,
        scale: 1.5,
      });

      // Holographic Marquee Horizontal Scroll
      gsap.to(marqueeRef.current, {
        scrollTrigger: {
          trigger: ".marquee-trigger",
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        xPercent: -50,
        ease: "none" // linear movement
      });

      // Node Revelations
      const products = gsap.utils.toArray('.product-node');
      gsap.from(products, {
        scrollTrigger: {
          trigger: ".product-trigger",
          start: "top 70%",
          end: "bottom bottom",
          scrub: 1,
        },
        y: 200,
        opacity: 0,
        rotationX: 45,
        stagger: 0.3,
        transformOrigin: "center bottom"
      });

    }, mainRef);

    return () => ctx.revert();
  }, []);

  const handleTerminalSubmit = (e) => {
    e.preventDefault();
    setQueryState({ status: 'transmitting', logs: ['Initiating secure handshake...', 'Encrypting payload...', 'Transmitting bytes'] });
    
    // Simulate Terminal output
    setTimeout(() => setQueryState(prev => ({ ...prev, logs: [...prev.logs, '[==========] 100%'] })), 800);
    setTimeout(() => {
      setQueryState({ status: 'success', logs: ['Transmission Successful.', 'A UTICx operative will contact you regarding this intercept.'] });
      formRef.current.reset();
    }, 1800);
  };

  return (
    <div ref={mainRef} className="app-container">
      {/* Magnetic Custom Cursor */}
      <div 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`}
        style={{ left: cursorPos.x, top: cursorPos.y }}
      ></div>

      {/* Cinematic Film Grain */}
      <div className="film-grain"></div>

      {/* 3D WebGL Background Fixed Canvas */}
      <Scene />

      {/* Expanded Product Modal UI (Conditionally Rendered) */}
      <div className={`product-modal-overlay ${activeProduct ? 'active' : ''}`}>
        {activeProduct && (
          <div className="product-modal-content">
            <button className="close-btn interactive" onClick={() => setActiveProduct(null)}>✕</button>
            <span style={{ color: 'var(--accent-cyan)', letterSpacing: '2px', textTransform: 'uppercase' }}>System Interrogation</span>
            <h2 className="huge-title" style={{ fontSize: '4rem', marginTop: '1rem' }}>{productData[activeProduct].title}</h2>
            <p className="section-subtitle" style={{ maxWidth: '800px' }}>{productData[activeProduct].desc}</p>
            
            <div className="modal-grid">
              {productData[activeProduct].features.map((feat, idx) => (
                <div key={idx} className="modal-feature">
                  <h4>{feat.title}</h4>
                  <p>{feat.text}</p>
                </div>
              ))}
            </div>
            
            <button className="terminal-btn interactive" style={{ marginTop: '2rem' }} onClick={() => { setActiveProduct(null); document.getElementById('terminal').scrollIntoView(); }}>
              Initialize Connection
            </button>
          </div>
        )}
      </div>

      {/* Absolute Header Overlay */}
      <header className="site-header">
        <div className="logo-main interactive" style={{ cursor: 'pointer' }} onClick={() => window.scrollTo(0,0)}>
          UTICx<span className="text-cyan">.</span>
        </div>
        <nav>
          <a href="#about" style={{ color: 'white', textDecoration: 'none', marginRight: '2rem', fontFamily: 'var(--font-heading)' }} className="interactive">SYSTEM</a>
          <a href="#products" style={{ color: 'white', textDecoration: 'none', marginRight: '2rem', fontFamily: 'var(--font-heading)' }} className="interactive">NODES</a>
          <a href="#terminal" style={{ color: 'white', textDecoration: 'none', fontFamily: 'var(--font-heading)' }} className="interactive">UPLINK</a>
        </nav>
      </header>

      {/* Scrolling HTML Content */}
      <div className="scroll-container">
        
        <section className="hero-section" style={{ height: '150vh', position: 'relative' }}>
          <div ref={titleRef} style={{ position: 'absolute', top: '40%', left: '10vw' }}>
            <h1 className="huge-title">
              THE <br /> 
              <span className="text-outline">SPATIAL</span> <br /> 
              DIGITAL <br /> 
              <span className="text-cyan">UNIVERSE</span>
            </h1>
          </div>
        </section>

        {/* The Trust Grid (Clients Marquee) */}
        <div className="marquee-trigger" style={{ height: '50vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
          <div ref={marqueeRef} style={{ display: 'flex', width: '200vw' }}>
            <div className="marquee-content"> ACME CORP / GLOBAL DATA / NEXUS DIGITAL / VERTEX SOLUTIONS / QUANTUM PARADIGM / ACME CORP / GLOBAL DATA </div>
          </div>
        </div>

        <section id="about" style={{ minHeight: '100vh', padding: '10vw' }}>
          <div className="glass-panel" style={{ padding: '4rem', maxWidth: '800px', backdropFilter: 'blur(30px)' }}>
            <span style={{ color: 'var(--accent-purple)', letterSpacing: '2px', textTransform: 'uppercase' }}>Mission Parameters</span>
            <h2 style={{ fontSize: '3rem', marginBottom: '2rem', marginTop: '1rem' }}>Not a Website.<br/>An <span className="text-cyan">OS</span>.</h2>
            <p className="section-subtitle">
              We engineer uncompromising software platforms that transcend traditional layouts. UTICx develops enterprise-grade architecture for corporations demanding absolute performance, unbreakable security, and massive scale.
            </p>
            <p className="section-subtitle" style={{ fontSize: '1.2rem', marginTop: '1.5rem' }}>
              You are currently interacting with our core spatial engine—a fully WebGL accelerated interface built to demonstrate our engineering capabilities in real-time.
            </p>
          </div>
        </section>

        <section className="product-trigger" id="products" style={{ minHeight: '120vh', padding: '10vw' }}>
          <h2 className="huge-title text-outline" style={{ fontSize: '6rem' }}>PRODUCT NODES</h2>
          
          <div className="product-nodes">
            <div className="product-node glass-panel interactive" onClick={() => setActiveProduct('datavault')}>
              <h3 className="text-cyan">DataVault Analytics</h3>
              <p>Initialize real-time particle storms to visualize terabytes of unstructured data.</p>
              <div style={{ marginTop: '2rem', fontWeight: 'bold' }}>[ INTERROGATE NODE ]</div>
            </div>

            <div className="product-node glass-panel interactive" onClick={() => setActiveProduct('nexus')}>
              <h3 style={{ color: 'var(--accent-purple)' }}>Nexus Gateway</h3>
              <p>Visualize ultra-low latency edge routing across a 3D topographic network simulation.</p>
              <div style={{ marginTop: '2rem', fontWeight: 'bold' }}>[ INTERROGATE NODE ]</div>
            </div>

            <div className="product-node glass-panel interactive" onClick={() => setActiveProduct('omnicore')}>
              <h3 style={{ color: 'white' }}>OmniCore Framework</h3>
              <p>Deconstruct our multi-tenant SaaS architecture in an interactive holographic model.</p>
              <div style={{ marginTop: '2rem', fontWeight: 'bold' }}>[ INTERROGATE NODE ]</div>
            </div>
          </div>
        </section>

        <section id="terminal" style={{ minHeight: '100vh', padding: '10vw', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ width: '100%', maxWidth: '800px' }}>
            <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Secure <span className="text-cyan">Uplink</span></h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '3rem' }}>Establish direct communication with UTICx engineering intercept.</p>
            
            <form ref={formRef} className="terminal-form" onSubmit={handleTerminalSubmit}>
              <div className="terminal-header">
                <span>LOCAL_TERMINAL_ID: {Math.floor(Math.random() * 90000) + 10000}</span>
                <span>STATUS: {queryState.status.toUpperCase()}</span>
              </div>
              
              {queryState.status === 'idle' ? (
                <>
                  <input type="text" placeholder="[ ENTER_IDENTIFICATION ] // Name" required className="interactive"/>
                  <input type="email" placeholder="[ ENTER_COMM_NODE ] // Email Addr" required className="interactive"/>
                  <textarea rows="4" placeholder="[ ENTER_PAYLOAD ] // Transmission Details" required className="interactive"></textarea>
                  <button type="submit" className="terminal-btn interactive">Broadcast Signal_</button>
                </>
              ) : (
                <div style={{ color: queryState.status === 'success' ? '#00F3FF' : '#9D4EDD', minHeight: '200px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {queryState.logs.map((log, i) => <div key={i}>{'>'} {log}</div>)}
                  {queryState.status === 'success' && (
                     <button type="button" className="terminal-btn interactive" style={{ marginTop: 'auto' }} onClick={() => setQueryState({status: 'idle', logs:[]})}>Re-Initialize Form_</button>
                  )}
                </div>
              )}
            </form>
          </div>
        </section>

        <footer style={{ padding: '5vw 10vw', textAlign: 'center', color: 'var(--text-secondary)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <p>UTICx Spatial Engine v3.1_ // End of Transmission</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
