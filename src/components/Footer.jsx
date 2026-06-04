import React from 'react'
import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="footer-outer">
      <style>{`
        .footer-outer {
          background: var(--clr-teal-600); /* Matches the vibrant green from the screenshot */
          color: white;
          padding: 5rem 0 2rem;
          font-family: inherit;
        }
        .footer-top {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 4rem;
          flex-wrap: wrap;
          gap: 2rem;
        }
        .footer-brand-nav {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }
        .footer-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .footer-brand-logo {
          width: 42px;
          height: 42px;
          background: white;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
        }
        .footer-brand-title {
          font-weight: 700;
          font-size: 1.15rem;
          line-height: 1.15;
          color: white;
        }
        .footer-nav-links {
          display: flex;
          gap: 2rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-nav-link {
          color: rgba(255, 255, 255, 0.95);
          text-decoration: none;
          font-weight: 600;
          font-size: 1rem;
          transition: opacity 0.2s ease;
        }
        .footer-nav-link:hover {
          opacity: 0.8;
        }
        .footer-newsletter {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          max-width: 400px;
          width: 100%;
        }
        .footer-newsletter-label {
          font-weight: 600;
          font-size: 0.95rem;
          color: white;
          text-align: left;
        }
        .footer-newsletter-form {
          display: flex;
          gap: 0.75rem;
          width: 100%;
        }
        .footer-newsletter-input {
          flex: 1;
          height: 48px;
          padding: 0 1.25rem;
          border-radius: 12px;
          border: none;
          outline: none;
          font-size: 0.95rem;
          color: var(--clr-gray-800);
          background: white;
        }
        .footer-newsletter-input::placeholder {
          color: var(--clr-gray-400);
        }
        .footer-newsletter .btn-secondary {
          background-color: var(--clr-white);
          color: var(--clr-teal-600);
        }
        .footer-newsletter .btn-secondary:hover {
          background-color: var(--clr-gray-50);
          transform: scale(1.02);
        }
        .footer-giant-text {
          font-size: clamp(4rem, 18vw, 13.5rem);
          font-weight: 900;
          text-align: center;
          color: white;
          line-height: 0.85;
          margin: 5rem 0 6rem;
          letter-spacing: -0.02em;
          user-select: none;
        }
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.2);
          padding-top: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.9);
        }
        .footer-bottom-links {
          display: flex;
          gap: 1.5rem;
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .footer-bottom-link {
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          transition: opacity 0.2s;
        }
        .footer-bottom-link:hover {
          opacity: 0.8;
        }
        
        @media (max-width: 900px) {
          .footer-top {
            flex-direction: column;
            align-items: stretch;
            gap: 2.5rem;
          }
          .footer-brand-nav {
            gap: 1.5rem;
          }
          .footer-giant-text {
            margin: 3rem 0 4rem;
          }
        }
        @media (max-width: 600px) {
          .footer-newsletter-form {
            flex-direction: column;
          }
          .footer-nav-links {
            flex-direction: column;
            gap: 0.75rem;
          }
          .footer-bottom {
            flex-direction: column-reverse;
            text-align: center;
            gap: 1.5rem;
          }
          .footer-bottom-links {
            justify-content: center;
          }
        }
      `}</style>

      <div className="container">
        <div className="footer-top">
          {/* Brand & Nav Column */}
          <div className="footer-brand-nav">
            <div className="footer-brand">
              <div className="footer-brand-logo">
                <BookOpen size={22} color="var(--clr-teal-600)" strokeWidth={2.5} />
              </div>
              <div className="footer-brand-title">
                Taqwa Internation<br />Academy
              </div>
            </div>
            
            <ul className="footer-nav-links">
              <li><Link to="/" className="footer-nav-link">Home</Link></li>
              <li><Link to="/courses" className="footer-nav-link">Courses</Link></li>
              <li><Link to="/about" className="footer-nav-link">About</Link></li>
              <li><Link to="/contact" className="footer-nav-link">Contact</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-newsletter">
            <div className="footer-newsletter-label">Join our newsletter</div>
            <form className="footer-newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Subscribed successfully!'); }}>
              <input 
                type="email" 
                className="footer-newsletter-input" 
                placeholder="Enter your email" 
                required 
              />
              <button type="submit" className="btn btn-secondary btn-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Giant "TAQWA" Logo Text */}
        <div className="footer-giant-text">
          TAQWA
        </div>

        {/* Copyright & Policy Links */}
        <div className="footer-bottom">
          <div>© 2026, Taqwa International Academy</div>
          <ul className="footer-bottom-links">
            <li><a href="#" className="footer-bottom-link">Terms</a></li>
            <li><a href="#" className="footer-bottom-link">Privacy</a></li>
            <li><a href="#" className="footer-bottom-link">Cookies</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}

export default Footer
