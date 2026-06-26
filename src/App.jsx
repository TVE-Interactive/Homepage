import React, { useState } from 'react';
import { Sparkles, ArrowUpRight, Smile } from 'lucide-react';

export default function App() {
  const currentYear = new Date().getFullYear();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const projects = [
    {
      title: "Frontier Conflict",
      type: "Sci-Fi Strategy MMO",
      description: "Command fleets, build intricate stellar economies, and conquer disputed space sectors in a deep, server-authoritative simulation governed by the galactic ACCORD treaty.",
      status: "In Development",
      accent: "#ff4a4a",
      tags: ["React", "Firebase", "JavaScript", "Space Lore"],
      link: "https://frontierconflict.space"
    },
    {
      title: "OutTrade Online",
      type: "Stock Market Simulator",
      description: "A fast-paced, real-time economic trading dashboard game featuring a simulated stock market ecosystem and robust user communication utilities.",
      status: "Live Production",
      accent: "#9d4edd",
      tags: ["React", "Node.js", "Firestore Transact", "Finance Sim"],
      link: "https://outtradeonline.com"
    },
    {
      title: "BitLinky",
      type: "Premium Creator Utility",
      description: "A high-performance link-in-bio platform engineered for indie makers and digital creators. Features fluid custom theme switching and structural layouts optimized for maximum web presence.",
      status: "Live Production",
      accent: "#00dfa2",
      tags: ["Vite", "Tailwind CSS", "Stripe Checkout", "SEO Engine"],
      link: "https://bitlinky.me"
    }
  ];

  return (
    <div className="animate-pop" style={{
      width: '100vw',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '100px 24px',
      boxSizing: 'border-box',
    }}>
      
      {/* STUDIO HERO BANNER */}
      <header style={{ 
        textAlign: 'center', 
        marginBottom: '90px', 
        width: '100%', 
        maxWidth: '700px' 
      }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          backgroundColor: '#ffb800',
          color: '#1a1a1a',
          fontSize: '12px',
          fontWeight: '800',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          padding: '6px 16px',
          border: '3px solid #1a1a1a',
          boxShadow: '3px 3px 0px #1a1a1a',
          borderRadius: '4px',
          marginBottom: '28px'
        }}>
          <Sparkles size={14} fill="#1a1a1a" />
          <span>INDIE DEV</span>
        </div>
        <img 
          src="/title.png" 
          alt="TVE Interactive Logo" 
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            margin: '0 auto 24px auto',
          }}
        />
        
        <p style={{ 
          fontSize: '20px', 
          fontWeight: '500',
          color: '#4a4a4a', 
          lineHeight: '1.4',
          margin: 0,
          maxWidth: '560px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          An independent development studio crafting modular web tools and immersive economic strategy games.
        </p>
      </header>

      {/* THE BOX MANIFEST */}
      <main style={{ width: '100%', maxWidth: '720px', flex: '1' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          {projects.map((project, index) => (
            <div 
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                backgroundColor: '#ffffff',
                border: '4px solid #1a1a1a',
                borderRadius: '8px',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px',
                position: 'relative',
                
                // Solid, hard-edged offset shadows
                boxShadow: hoveredIndex === index 
                  ? `12px 12px 0px ${project.accent}` 
                  : '8px 8px 0px #1a1a1a',
                  
                transform: hoveredIndex === index ? 'translate(-4px, -4px)' : 'none',
                transition: 'all 0.15s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
            >
              {/* Status Pill Block */}
              <div style={{ 
                position: 'absolute', 
                top: '-18px', 
                left: '24px', 
                backgroundColor: '#1a1a1a', 
                color: '#ffffff',
                fontSize: '11px',
                fontFamily: 'monospace',
                fontWeight: '700',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                padding: '6px 14px',
                border: '3px solid #1a1a1a',
                borderRadius: '4px'
              }}>
                {project.status}
              </div>

              <div style={{ marginTop: '6px' }}>
                <span style={{ fontSize: '12px', color: '#666', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {project.type}
                </span>
                <h3 style={{ fontSize: '32px', fontWeight: '800', color: '#1a1a1a', margin: '2px 0 0 0', letterSpacing: '-0.5px' }}>
                  {project.title}
                </h3>
              </div>

              <p style={{ fontSize: '16px', color: '#333333', lineHeight: '1.5', margin: 0 }}>
                {project.description}
              </p>

              {/* Badges */}
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} style={{
                    fontSize: '12px',
                    fontWeight: '700',
                    backgroundColor: '#f0f0f0',
                    color: '#1a1a1a',
                    padding: '4px 12px',
                    border: '2px solid #1a1a1a',
                    borderRadius: '4px',
                    boxShadow: '2px 2px 0px #1a1a1a'
                  }}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Button */}
              <div style={{ marginTop: '10px' }}>
                {project.link !== '#' ? (
                  <a 
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      backgroundColor: '#1a1a1a',
                      color: '#ffffff',
                      fontSize: '14px',
                      fontWeight: '800',
                      textTransform: 'uppercase',
                      letterSpacing: '0.5px',
                      padding: '12px 24px',
                      borderRadius: '6px',
                      border: '3px solid #1a1a1a',
                      textDecoration: 'none',
                      boxShadow: hoveredIndex === index ? `4px 4px 0px ${project.accent}` : 'none',
                      transition: 'all 0.1s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#333333'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1a1a1a'}
                  >
                    <span>LAUNCH PROJECT</span>
                    <ArrowUpRight size={16} strokeWidth={2.5} />
                  </a>
                ) : (
                  <div style={{ 
                    fontSize: '13px', 
                    color: '#666', 
                    fontWeight: '700',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#eee',
                    padding: '8px 16px',
                    border: '2px dashed #1a1a1a',
                    borderRadius: '4px'
                  }}>
                    <Smile size={14} />
                    <span>COMING SOON</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FOOTER */}
      <footer style={{ 
        width: '100%', 
        maxWidth: '720px', 
        marginTop: '140px', 
        borderTop: '4px solid #1a1a1a', 
        paddingTop: '32px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontSize: '13px',
        fontWeight: '700',
        color: '#1a1a1a'
      }}>
        <div>
          © {currentYear} TVE INTERACTIVE. ALL RIGHTS RESERVED.
        </div>
        
        <a 
          href="https://github.com/TVE-Interactive" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ 
            color: '#1a1a1a', 
            display: 'flex', 
            alignItems: 'center',
            textDecoration: 'none',
            gap: '8px',
            backgroundColor: '#ffffff',
            padding: '6px 16px',
            border: '3px solid #1a1a1a',
            boxShadow: '3px 3px 0px #1a1a1a',
            borderRadius: '4px',
            transition: 'transform 0.1s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translate(-2px, -2px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'none'}
        >
          <span>GITHUB</span>
          <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
        </a>
      </footer>

    </div>
  );
}