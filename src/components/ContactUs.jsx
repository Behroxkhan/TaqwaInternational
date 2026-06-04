import React from 'react'
import { Mail, Phone, MapPin } from 'lucide-react'

const ContactUs = () => {
  return (
    <section id="contact" className="section-padding container">
      <style>{`
        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .contact-form-col {
          padding-right: 2rem;
        }
        .contact-info-col {
          background: var(--clr-teal-600); /* A vivid green similar to the screenshot */
          border-radius: 24px;
          padding: 4rem 3rem;
          color: white;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          box-shadow: 0 20px 40px rgba(11, 158, 96, 0.15);
        }
        .contact-info-item {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .contact-icon-box {
          width: 48px;
          height: 48px;
          background: white;
          color: var(--clr-teal-600);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }
        .contact-label {
          color: var(--clr-teal-600);
          font-weight: 700;
          font-size: 0.95rem;
          margin-bottom: 1rem;
        }
        .contact-heading {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          line-height: 1.2;
          color: var(--clr-gray-900);
          margin-bottom: 1.25rem;
          letter-spacing: -0.02em;
        }
        .contact-desc {
          color: var(--clr-gray-600);
          font-size: 1.05rem;
          line-height: 1.6;
          margin-bottom: 2.5rem;
        }
        .c-form-group {
          margin-bottom: 1.5rem;
        }
        .c-form-label {
          display: block;
          font-weight: 600;
          color: var(--clr-gray-900);
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }
        .c-form-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border: 1px solid var(--clr-gray-200);
          border-radius: 8px;
          font-family: inherit;
          font-size: 1rem;
          transition: border-color 0.2s;
        }
        .c-form-input:focus {
          outline: none;
          border-color: var(--clr-teal-600);
          box-shadow: 0 0 0 3px var(--clr-teal-50);
        }
        .checkbox-wrap {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
        }
        .checkbox-wrap input[type="checkbox"] {
          margin-top: 0.25rem;
          accent-color: var(--clr-teal-600);
          width: 18px;
          height: 18px;
        }
        .checkbox-text {
          font-size: 0.9rem;
          color: var(--clr-gray-600);
        }
        .checkbox-text a {
          color: var(--clr-teal-600);
          text-decoration: underline;
        }
        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .contact-form-col {
            padding-right: 0;
          }
          .contact-info-col {
            padding: 3rem 2rem;
          }
        }
      `}</style>

      <div className="contact-grid">
        {/* Left Column - Form */}
        <div className="contact-form-col">
          <div className="contact-label">Contact us</div>
          <h2 className="contact-heading">
            We'd Love To Hear <br />
            From <span style={{ color: 'var(--clr-teal-600)' }}>You.</span>
          </h2>
          <p className="contact-desc">
            Have a question about our courses or want to discuss a custom learning plan? Drop us a message and our team will get back to you shortly.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Thanks for your message! We'll get back to you soon."); }}>
            <div className="c-form-group">
              <label className="c-form-label">Name</label>
              <input type="text" className="c-form-input" placeholder="Name" required />
            </div>
            
            <div className="c-form-group">
              <label className="c-form-label">Email</label>
              <input type="email" className="c-form-input" placeholder="Email" required />
            </div>
            
            <div className="c-form-group">
              <label className="c-form-label">Message</label>
              <textarea className="c-form-input" placeholder="How can we help you?" rows="4" style={{ resize: 'vertical' }} required></textarea>
            </div>
            
            <label className="checkbox-wrap">
              <input type="checkbox" required />
              <span className="checkbox-text">
                By selecting this you agree to our <a href="#">Privacy Policy</a>.
              </span>
            </label>
            
             <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
               Send message
             </button>
          </form>
        </div>

        {/* Right Column - Info */}
        <div className="contact-info-col">
          <div className="contact-info-item">
            <div className="contact-icon-box">
              <Phone size={22} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>Call us</div>
              <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem' }}>+92 3112435436</div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon-box">
              <Mail size={22} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>Write an email</div>
              <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem', wordBreak: 'break-all' }}>taqwainternationacademy@gmail.com</div>
            </div>
          </div>

          <div className="contact-info-item">
            <div className="contact-icon-box">
              <MapPin size={22} strokeWidth={2.5} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1.05rem', marginBottom: '0.25rem' }}>Visit our office</div>
              <div style={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.95rem' }}>Online (Global Reach)</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactUs
