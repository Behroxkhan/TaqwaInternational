import React, { useState } from 'react'
import { PlusCircle, MinusCircle } from 'lucide-react'

const FAQ = () => {
  const faqs = [
    { q: "Do you offer free trial classes?", a: "Yes — every new student gets a complimentary 30-minute trial class with no commitment. It's the best way to meet your teacher and feel the experience." },
    { q: "Are female teachers available?", a: "Yes, we have a dedicated team of highly qualified female tutors for sisters and children." },
    { q: "What age groups do you teach?", a: "We teach students of all ages, starting from children as young as 4 years old, all the way to adults and seniors." },
    { q: "Which countries do you serve?", a: "We serve students globally. Our scheduling system adapts to your local timezone to find the perfect slot." },
    { q: "What platforms are used for classes?", a: "We primarily use Zoom and our custom virtual classroom which includes interactive whiteboards and screen sharing for the best learning experience." }
  ]

  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="section-padding container" style={{ minHeight: '748px', display: 'flex', alignItems: 'center' }}>
      <style>{`
        .faq-grid {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
          align-items: start;
          width: 100%;
        }
        .faq-left {
          position: sticky;
          top: 120px;
        }
        .faq-label {
          color: var(--clr-teal-600);
          font-weight: 700;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }
        .faq-heading {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1.2;
          color: var(--clr-gray-900);
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }
        .faq-desc {
          color: var(--clr-gray-600);
          font-size: 1.05rem;
          line-height: 1.6;
        }
        .faq-desc a {
          color: var(--clr-gray-600);
          text-decoration: underline;
          text-underline-offset: 4px;
        }
        .faq-desc a:hover {
          color: var(--clr-teal-600);
        }
        .faq-items-container {
          display: flex;
          flex-direction: column;
          gap: 16px; /* Exactly 16px gap as requested */
        }
        .faq-item {
          border-radius: 16px;
          transition: all 0.2s ease;
        }
        .faq-item.active {
          background: #f8fafc;
        }
        .faq-question {
          width: 100%;
          padding: 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: none;
          border: none;
          cursor: pointer;
          text-align: left;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--clr-gray-900);
        }
        .faq-answer {
          padding: 0 1.5rem 1.5rem;
          color: var(--clr-gray-600);
          font-size: 0.95rem;
          line-height: 1.6;
        }
        
        @media (max-width: 900px) {
          .faq-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .faq-left {
            position: static;
          }
        }
      `}</style>

      <div className="faq-grid">
        {/* Left Column */}
        <div className="faq-left">
          <div className="faq-label">Support</div>
          <h2 className="faq-heading">FAQs</h2>
          <p className="faq-desc">
            Everything you need to know about our courses and platform. Can't find the answer you're looking for? Please <a href="#contact">chat to our friendly team</a>.
          </p>
        </div>

        {/* Right Column */}
        <div className="faq-items-container">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`faq-item ${open === idx ? 'active' : ''}`}>
              <button 
                onClick={() => setOpen(open === idx ? -1 : idx)}
                className="faq-question"
              >
                {faq.q}
                {open === idx ? 
                  <MinusCircle size={22} color="var(--clr-gray-400)" strokeWidth={1.5} style={{ flexShrink: 0, marginLeft: '1rem' }} /> : 
                  <PlusCircle size={22} color="var(--clr-gray-400)" strokeWidth={1.5} style={{ flexShrink: 0, marginLeft: '1rem' }} />
                }
              </button>
              {open === idx && (
                <div className="faq-answer">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
