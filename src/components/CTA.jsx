import React from 'react'

const CTA = ({ openModal }) => {
  return (
    <section className="container" style={{ margin: '4rem auto 6rem' }}>
      <style>{`
        .cta-banner {
          position: relative;
          background: var(--clr-teal-700); /* Brand Teal / Emerald */
          background: linear-gradient(135deg, var(--clr-teal-700) 0%, var(--clr-teal-800) 100%);
          border-radius: 24px;
          padding: 5rem 2rem;
          color: white;
          text-align: center;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(11, 158, 96, 0.15);
        }
        .cta-content {
          position: relative;
          z-index: 2;
          max-width: 700px;
          margin: 0 auto;
        }
        .cta-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1.25;
          margin-bottom: 2rem;
          letter-spacing: -0.02em;
        }
        .cta-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          align-items: center;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }
        .cta-banner .btn-secondary {
          background-color: var(--clr-white);
          color: var(--clr-teal-700);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        .cta-banner .btn-secondary:hover {
          background-color: var(--clr-gray-50);
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
        }
        .cta-banner .btn-tertiary {
          border-color: rgba(255, 255, 255, 0.4);
          color: var(--clr-white);
        }
        .cta-banner .btn-tertiary:hover {
          background-color: rgba(255, 255, 255, 0.1);
          border-color: var(--clr-white);
          transform: translateY(-2px);
        }
        .cta-subtext {
          font-size: 0.95rem;
          color: rgba(255, 255, 255, 0.8);
          font-weight: 500;
        }
        
        /* Absolute SVG mandala ornament for premium look */
        .cta-ornament-left {
          position: absolute;
          left: 5%;
          top: 50%;
          transform: translateY(-50%);
          opacity: 0.08;
          color: white;
          pointer-events: none;
          z-index: 1;
        }
        .cta-ornament-right {
          position: absolute;
          right: 5%;
          top: 50%;
          transform: translateY(-50%) rotate(45deg);
          opacity: 0.08;
          color: white;
          pointer-events: none;
          z-index: 1;
        }
        
        @media (max-width: 768px) {
          .cta-banner {
            padding: 4rem 1.5rem;
          }
          .cta-ornament-left, .cta-ornament-right {
            display: none;
          }
        }
      `}</style>

      <div className="cta-banner">
        {/* Decorative Background Mandalas */}
        <svg className="cta-ornament-left" width="280" height="280" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.75" />
          <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" stroke="currentColor" strokeWidth="0.5" />
          <polygon points="50,15 62,38 85,50 62,62 50,85 38,62 15,50 38,38" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>

        <svg className="cta-ornament-right" width="280" height="280" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" />
          <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="0.75" />
          <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" stroke="currentColor" strokeWidth="0.5" />
          <polygon points="50,15 62,38 85,50 62,62 50,85 38,62 15,50 38,38" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="10" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>

        <div className="cta-content">
          <h2 className="cta-title">Ready To Begin Your Quran Journey?</h2>
          
          <div className="cta-buttons">
            <button className="btn btn-secondary btn-lg" onClick={openModal}>
              1 Week Free Trial
            </button>
            <a 
              href="https://wa.me/923112435436" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-tertiary btn-lg"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.012 2c-5.506 0-9.989 4.478-9.99 9.984a9.96 9.96 0 0 0 1.333 4.993L2 22l5.13-1.347a9.96 9.96 0 0 0 4.88 1.28h.005c5.502 0 9.985-4.479 9.988-9.986 0-2.67-1.037-5.178-2.923-7.065C17.195 3.003 14.685 2 12.012 2zm5.727 14.154c-.25.703-1.458 1.37-2.008 1.458-.49.078-.973.28-3.155-.572-2.793-1.09-4.57-3.926-4.71-4.11-.14-.186-1.12-1.488-1.12-2.839 0-1.35.702-2.012.952-2.274.25-.262.553-.327.738-.327.184 0 .37.002.53.01.17.008.397-.065.62.476.223.54.764 1.86.83 1.992.067.13.11.282.023.456-.088.174-.132.282-.262.433-.13.15-.272.338-.39.453-.13.13-.268.272-.116.53.15.26.668 1.097 1.433 1.776.985.875 1.815 1.144 2.073 1.275.26.13.41.11.564-.065.152-.174.653-.762.83-.1.176.664 1.172 1.328 1.37.198.196.393.36.46.474.065.114.065.218-.01.442z"/>
              </svg>
              WhatsApp
            </a>
          </div>

          <p className="cta-subtext">No Registration Fee. Flexible Timings Available.</p>
        </div>
      </div>
    </section>
  )
}

export default CTA
