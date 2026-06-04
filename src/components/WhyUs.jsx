import React from 'react'
import { User, Award, Clock, Smile, Heart } from 'lucide-react'

const WhyUs = ({ openModal }) => {
  const features = [
    { icon: <User size={24} />, title: 'One-on-One Classes', desc: 'Personal attention with focused, distraction-free private sessions.' },
    { icon: <Award size={24} />, title: 'Certified Quran Teachers', desc: 'Ijazah-certified scholars from Al-Azhar and renowned institutions.' },
    { icon: <Clock size={24} />, title: 'Flexible Scheduling', desc: 'Pick the time that works for you across every timezone.' },
    { icon: <Smile size={24} />, title: 'Kid-Friendly Learning', desc: 'Engaging methods designed to keep children excited about learning.' },
    { icon: <Heart size={24} />, title: 'Female Tutors Available', desc: 'Dedicated sister teachers for women and young girls.' }
  ]

  return (
    <section id="about" className="section-padding container">
      <style>{`
        .about-us-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          margin-bottom: 5rem;
        }
        .about-us-img-wrap {
          width: 100%;
          height: 100%;
          min-height: 380px;
          position: relative;
        }
        .about-us-img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 24px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.06);
        }
        @media (max-width: 900px) {
          .about-us-grid {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          .about-us-img-wrap {
            min-height: 280px;
            order: -1;
          }
        }
      `}</style>

      {/* New About Us Top Section matching screenshot */}
      <div className="about-us-grid">
        {/* Left Column (Text & Buttons) */}
        <div>
          <div style={{ color: 'var(--clr-teal-600)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem' }}>
            About Us
          </div>
          
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.2, color: 'var(--clr-gray-900)', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
            Hi. We're Taqwa International <br className="hidden sm:block" />
            <span style={{ color: 'var(--clr-teal-600)' }}>Academy.</span>
          </h2>
          
          <p style={{ fontSize: '1.05rem', color: 'var(--clr-gray-600)', marginBottom: '2.5rem', lineHeight: 1.6 }}>
            At Taqwa International Academy, we provide one-on-one online Quran classes with certified teachers, flexible scheduling, and a focused learning environment for children and adults worldwide. Our mission is to make Islamic education accessible, engaging, and spiritually enriching.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={openModal}>
              Book Free Trial
            </button>
            <a href="https://wa.me/923110168186" target="_blank" rel="noopener noreferrer" className="btn btn-tertiary btn-lg">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
              </svg> 
              WhatsApp
            </a>
          </div>
        </div>

        {/* Right Column (Image) */}
        <div className="about-us-img-wrap">
          <img 
            src="/assets/quran-scene.png" 
            alt="About Taqwa International Academy" 
            className="about-us-img"
          />
        </div>
      </div>

      {/* Existing Why Choose Us features underneath */}
      <div className="grid-3">
        {features.map((feature, idx) => (
          <div key={idx} style={{ padding: '2rem', background: 'var(--clr-white)', border: '1px solid var(--clr-gray-100)', borderRadius: 'var(--radius-xl)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '48px', height: '48px', background: 'var(--clr-teal-50)', color: 'var(--clr-teal-600)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
              {feature.icon}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '0.75rem', color: 'var(--clr-gray-900)' }}>{feature.title}</h3>
            <p style={{ color: 'var(--clr-gray-600)' }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default WhyUs
