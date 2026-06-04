import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const courseIcon = (type) => {
  const icons = {
    qaida: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
      </svg>
    ),
    tajweed: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M12 8v4l3 3"/>
      </svg>
    ),
    hifz: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>
      </svg>
    ),
    islamic: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    translation: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
    arabic: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>
      </svg>
    ),
  }
  return icons[type] || icons.qaida
}

const courses = [
  { icon: 'qaida',      title: 'Noorani Qaida',          desc: 'Foundation of Quran reading. Letters, sounds, and basic rules.', image: '/assets/course-qaida.png' },
  { icon: 'tajweed',    title: 'Quran with Tajweed',     desc: 'Master the rules of pronunciation and recite beautifully.', image: '/assets/quran-scene.png' },
  { icon: 'hifz',       title: 'Hifz Program',           desc: 'Memorize the Holy Quran with structured revision plans.', image: '/assets/quran-scene.png' },
  { icon: 'islamic',    title: 'Islamic Studies for Kids', desc: 'Stories of prophets, pillars of Islam, and daily duas.', image: '/assets/quran-scene.png' },
  { icon: 'translation',title: 'Translation & Tafseer',  desc: 'Understand the meaning behind every verse you recite.', image: '/assets/quran-scene.png' },
  { icon: 'arabic',     title: 'Arabic Language',         desc: 'Read, write and converse in classical and modern Arabic.', image: '/assets/quran-scene.png' },
]

const Courses = ({ openModal, isPreview = false }) => {
  const [hoveredIdx, setHoveredIdx] = useState(0);

  const displayedCourses = isPreview ? courses.slice(0, 4) : courses;

  return (
    <section id="courses" className="section-padding container">
      <style>{`
        .courses-wrapper {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 3rem;
          align-items: start;
        }
        .courses-header {
          margin-bottom: 2.5rem;
        }
        .courses-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }
        .course-card {
          border: 1.5px solid var(--clr-gray-100);
          border-radius: 16px;
          padding: 1.5rem;
          background: var(--clr-white);
          transition: all 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          position: relative;
          overflow: hidden;
        }
        .course-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 6px;
          height: 100%;
          background: var(--clr-teal-600);
          transform: scaleY(0);
          transform-origin: center;
          transition: transform 0.3s ease;
        }
        .course-card:hover::before, .course-card.active::before {
          transform: scaleY(1);
        }
        .course-card:hover, .course-card.active {
          border-color: var(--clr-teal-600);
          box-shadow: 0 8px 24px rgba(13,148,136,0.12);
          transform: translateY(-2px);
        }
        .course-icon-wrap {
          width: 42px;
          height: 42px;
          border-radius: 10px;
          background: var(--clr-teal-50);
          color: var(--clr-teal-600);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .course-card-title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--clr-gray-900);
          line-height: 1.3;
        }
        .course-card-desc {
          font-size: 0.875rem;
          color: var(--clr-gray-600);
          line-height: 1.5;
          flex: 1;
        }
        .course-card .btn svg, .courses-wrapper .btn svg {
          transition: transform 0.2s ease;
        }
        .course-card .btn:hover svg, .courses-wrapper .btn:hover svg {
          transform: translateX(3px);
        }
        .courses-image-col {
          position: sticky;
          top: 140px;
          border-radius: 20px;
          overflow: hidden;
          height: 520px;
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
          background: var(--clr-white);
        }
        .courses-image-col img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center center;
          display: block;
          transition: opacity 0.5s ease-in-out;
        }

        @media (max-width: 1024px) {
          .courses-wrapper {
            grid-template-columns: 1fr 300px;
            gap: 2rem;
          }
          .courses-image-col {
            height: 460px;
          }
        }
        @media (max-width: 768px) {
          .courses-wrapper {
            grid-template-columns: 1fr;
          }
          .courses-image-col {
            display: none;
          }
          .courses-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        @media (max-width: 480px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="courses-wrapper">
        {/* Left: header + grid */}
        <div>
          <div className="courses-header">
            <div className="badge">Our Courses</div>
            <h2 style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', fontWeight: 700, color: 'var(--clr-gray-900)', lineHeight: 1.2, letterSpacing: '-0.02em', marginTop: '0.5rem' }}>
              Programs Designed For Every Stage Of Your{' '}
              <span style={{ color: 'var(--clr-teal-600)' }}>Journey</span>
            </h2>
          </div>

          <div className="courses-grid">
            {displayedCourses.map((course, idx) => (
              <div 
                key={idx} 
                className={`course-card ${hoveredIdx === idx ? 'active' : ''}`}
                onMouseEnter={() => setHoveredIdx(idx)}
              >
                <div className="course-icon-wrap">
                  {courseIcon(course.icon)}
                </div>
                <div className="course-card-title">{course.title}</div>
                <div className="course-card-desc">{course.desc}</div>
                <button 
                  className="btn btn-primary btn-sm" 
                  style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}
                  onClick={(e) => {
                    e.stopPropagation();
                    openModal();
                  }}
                >
                  Start Free Trial
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>
            ))}
          </div>
          
          {/* See All Courses Button */}
          {isPreview && (
            <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
              <Link 
                to="/courses"
                className="btn btn-secondary btn-lg"
              >
                See All Courses
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          )}
        </div>

        {/* Right: Islamic image with cross-fade animation */}
        <div className="courses-image-col">
          {courses.map((course, idx) => (
            <img 
              key={idx}
              src={course.image} 
              alt={course.title} 
              style={{
                opacity: hoveredIdx === idx ? 1 : 0,
                zIndex: hoveredIdx === idx ? 1 : 0
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Courses
