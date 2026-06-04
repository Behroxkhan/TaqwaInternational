import React from 'react'
import { AnimatedTestimonials } from './ui/AnimatedTestimonials'

const StudentVideos = ({ openModal }) => {
  const testimonials = [
    {
      quote: "Yusuf started Noorani Qaida from scratch. In just 3 months, he can now recognize all Arabic alphabets and read simple words with correct pronunciation!",
      name: "Yusuf (Age 7)",
      designation: "Noorani Qaida",
      src: "https://i.giphy.com/3o7TKMt1VVNkHV2PaE.gif",
      live: true
    },
    {
      quote: "Mariam is currently memorizing Juz Amma. Her teacher focuses on Tajweed rules and beautiful recitation. She has already memorized 15 Surahs with a beautiful tone!",
      name: "Mariam (Age 9)",
      designation: "Quran Hifz",
      src: "https://i.giphy.com/l41lFw057lAJQMwg0.gif",
      live: true
    },
    {
      quote: "Ayan is learning the basic Arabic letters through fun games and interactive slides. He loves his teacher and looks forward to every single session.",
      name: "Ayan (Age 6)",
      designation: "Arabic Basics",
      src: "https://i.giphy.com/L05Z5I0vjUq4U.gif",
      live: true
    },
    {
      quote: "As a busy adult learner, the flexible scheduling helped me learn Tajweed rules. I feel much more confident in my daily Quran recitation now, alhamdulillah.",
      name: "Aisha (Adult)",
      designation: "Tajweed Rules",
      src: "https://i.giphy.com/LmNwrBhejkK9EFP504.gif",
      live: true
    },
    {
      quote: "Hamza is reciting the Quran with proper rules of pronunciation and stop/start. His confidence and love for reading the Quran has grown immensely during our one-on-one sessions.",
      name: "Hamza (Age 8)",
      designation: "Quran Recitation",
      src: "https://i.giphy.com/Jk4ZT6R0OEUoM.gif",
      live: true
    }
  ]

  return (
    <section className="section-padding container" style={{ marginTop: '4rem', marginBottom: '4rem' }}>
      <div style={{ marginBottom: '4rem' }} className="sv-header-grid">
        <style>{`
          .sv-header-grid {
            margin-bottom: 4rem;
          }
          .sv-btn-container {
            margin-top: 1.5rem;
          }
          @media (max-width: 768px) {
            .sv-header-grid {
              text-align: center;
              margin-bottom: 2.5rem;
            }
            .sv-btn-container {
              display: flex;
              justify-content: center;
            }
          }
        `}</style>
        <div>
          <div className="badge">Student Videos</div>
          <h2 className="section-title" style={{ margin: 0 }}>
            Watch Our Students <span style={{ color: 'var(--clr-teal-600)' }}>Learning</span>
          </h2>
          <p style={{ color: 'var(--clr-gray-600)', fontSize: '1.05rem', lineHeight: 1.6, marginTop: '1rem', maxWidth: '600px' }}>
            See how kids and adults are improving their Quran reading, Tajweed, and confidence through interactive one on one online classes with our certified teachers.
          </p>
          <div className="sv-btn-container">
            <button className="btn btn-primary btn-lg" onClick={openModal}>
              Book Free Trial Class
            </button>
          </div>
        </div>
      </div>

      <AnimatedTestimonials testimonials={testimonials} autoplay={true} />
    </section>
  )
}

export default StudentVideos
