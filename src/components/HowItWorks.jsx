import React from 'react'

const HowItWorks = ({ openModal }) => {
  const steps = [
    { 
      num: '01', 
      title: 'Fill Registration Form', 
      desc: 'Fill out a quick form and pick a time that perfectly suits your daily schedule.',
      media: 'https://videos.pexels.com/video-files/4496268/4496268-sd_640_360_25fps.mp4'
    },
    { 
      num: '02', 
      title: 'Book a Free Trial Class', 
      desc: 'Connect with a certified tutor and discuss your specific learning goals.',
      media: 'https://videos.pexels.com/video-files/4084310/4084310-sd_640_360_25fps.mp4'
    },
    { 
      num: '03', 
      title: 'Select Your Course', 
      desc: 'Choose from our curated Islamic programs tailored to your unique level.',
      media: 'https://videos.pexels.com/video-files/5243003/5243003-sd_640_360_24fps.mp4'
    },
    { 
      num: '04', 
      title: 'Start Learning Online', 
      desc: 'Begin your personalized journey with weekly progress reports and guidance.',
      media: '/assets/quran-scene.png'
    }
  ]

  const renderMedia = (mediaUrl, title) => {
    if (mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm')) {
      return (
        <video 
          src={mediaUrl} 
          className="hiw-image"
          autoPlay 
          loop 
          muted 
          playsInline
        />
      )
    }
    return <img src={mediaUrl} alt={title} className="hiw-image" />
  }

  return (
    <section className="section-padding container">
      <style>{`
        .hiw-header {
          max-width: 600px;
          margin-bottom: 4rem;
        }
        .hiw-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }
        .hiw-card {
          display: flex;
          flex-direction: column;
          transition: transform 0.3s ease;
          cursor: pointer;
        }
        .hiw-card:hover {
          transform: translateY(-8px);
        }
        .hiw-image-wrap {
          width: 100%;
          padding-top: 68.75%; /* 16:11 Aspect Ratio */
          position: relative;
          border-radius: 20px;
          background: linear-gradient(145deg, var(--clr-gray-50), #f8fafc);
          border: 1px solid var(--clr-gray-100);
          margin-bottom: 1.5rem;
          box-shadow: inset 0 2px 10px rgba(0,0,0,0.02);
          overflow: hidden;
        }
        .hiw-image {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          width: calc(100% - 1.5rem);
          height: calc(100% - 1.5rem);
          object-fit: cover;
          border-radius: 12px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.08);
          transition: transform 0.5s ease, box-shadow 0.5s ease;
        }
        .hiw-card:hover .hiw-image {
          transform: scale(1.02);
          box-shadow: 0 15px 35px rgba(0,0,0,0.12);
        }
        .hiw-step {
          color: var(--clr-teal-600);
          font-weight: 800;
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          font-family: monospace;
          letter-spacing: 1px;
        }
        .hiw-title {
          font-weight: 700;
          font-size: 1.125rem;
          color: var(--clr-gray-900);
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }
        .hiw-desc {
          color: var(--clr-gray-600);
          line-height: 1.6;
          font-size: 0.95rem;
        }

        @media (max-width: 1024px) {
          .hiw-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 3rem 2rem;
          }
        }
        @media (max-width: 600px) {
          .hiw-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
      `}</style>

      <div className="hiw-header">
        <div style={{ color: 'var(--clr-teal-600)', fontWeight: 700, fontSize: '0.95rem', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          How it Works
        </div>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', fontWeight: 700, lineHeight: 1.2, color: 'var(--clr-gray-900)', marginBottom: '1.25rem', letterSpacing: '-0.02em' }}>
          Get Started In 4 Simple <br />
          <span style={{ color: 'var(--clr-teal-600)' }}>Steps.</span>
        </h2>
        <p style={{ fontSize: '1.05rem', color: 'var(--clr-gray-600)', lineHeight: 1.6, maxWidth: '480px' }}>
          A clear and transparent journey to master the Quran. Start your personalized learning experience today.
        </p>
      </div>

      <div className="hiw-grid">
        {steps.map((step, idx) => (
          <div key={idx} className="hiw-card">
            <div className="hiw-image-wrap">
              {renderMedia(step.media, step.title)}
            </div>
            <div>
              <div className="hiw-step">{step.num}</div>
              <h3 className="hiw-title">{step.title}</h3>
              <p className="hiw-desc">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center" style={{ marginTop: '4rem' }}>
        <button className="btn btn-primary btn-lg" onClick={openModal}>
          Start Your Free Trial
        </button>
      </div>
    </section>
  )
}

export default HowItWorks
