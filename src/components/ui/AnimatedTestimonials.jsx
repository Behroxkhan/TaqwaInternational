import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export const AnimatedTestimonials = ({
  testimonials = [],
  autoplay = false,
  autoplayInterval = 5000
}) => {
  const [active, setActive] = useState(0)

  const handleNext = useCallback(() => {
    setActive((prev) => (prev + 1) % testimonials.length)
  }, [testimonials.length])

  const handlePrev = useCallback(() => {
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }, [testimonials.length])

  const isActive = (index) => {
    return index === active
  }

  useEffect(() => {
    if (autoplay) {
      const interval = setInterval(handleNext, autoplayInterval)
      return () => clearInterval(interval)
    }
  }, [autoplay, autoplayInterval, handleNext])

  // Generate random rotations once to prevent recalculating and flickering on render
  const randomRotations = useMemo(() => {
    return testimonials.map(() => Math.floor(Math.random() * 21) - 10)
  }, [testimonials])

  if (!testimonials || testimonials.length === 0) return null

  return (
    <div className="at-wrapper">
      <style>{`
        .at-wrapper {
          width: 100%;
          margin: 0 auto;
        }
        .at-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        .at-image-col {
          position: relative;
          height: 380px;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .at-image-stack {
          position: relative;
          width: 320px;
          height: 350px;
        }
        .at-image-card {
          position: absolute;
          inset: 0;
          border-radius: var(--radius-2xl);
          overflow: hidden;
          background: #e5e7eb;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.06);
          border: 4px solid var(--clr-white);
          transform-origin: bottom center;
        }
        .at-image-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .at-badge-live {
          position: absolute;
          top: 1rem;
          right: 1rem;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          background: rgba(11, 158, 96, 0.95);
          padding: 0.25rem 0.6rem;
          border-radius: 6px;
          font-size: 0.7rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          font-weight: 700;
          color: white;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
          z-index: 10;
        }
        .at-live-dot {
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
          animation: at-pulse 1.5s infinite;
        }
        @keyframes at-pulse {
          0% { opacity: 0.3; }
          50% { opacity: 1; }
          100% { opacity: 0.3; }
        }
        .at-text-col {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .at-meta-container {
          min-height: 80px;
        }
        .at-name {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--clr-gray-900);
          letter-spacing: -0.01em;
          margin-bottom: 0.25rem;
        }
        .at-designation {
          font-size: 1rem;
          font-weight: 600;
          color: var(--clr-teal-600);
        }
        .at-quote-container {
          margin-top: 1.5rem;
          margin-bottom: 2rem;
          min-height: 120px;
        }
        .at-quote {
          font-size: 1.15rem;
          color: var(--clr-gray-600);
          line-height: 1.6;
        }
        .at-controls {
          display: flex;
          gap: 1rem;
          align-items: center;
        }
        .at-btn {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          border: 1px solid var(--clr-gray-200);
          background: var(--clr-white);
          color: var(--clr-gray-800);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }
        .at-btn:hover {
          background: var(--clr-teal-50);
          border-color: var(--clr-teal-600);
          color: var(--clr-teal-600);
          transform: translateY(-2px);
        }
        .at-btn:active {
          transform: translateY(0);
        }

        @media (max-width: 900px) {
          .at-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
            text-align: center;
          }
          .at-image-col {
            height: 320px;
          }
          .at-image-stack {
            width: 260px;
            height: 290px;
          }
          .at-text-col {
            align-items: center;
          }
          .at-quote-container {
            min-height: auto;
          }
          .at-controls {
            justify-content: center;
          }
        }
      `}</style>

      <div className="at-grid">
        {/* Left column: Image Stack */}
        <div className="at-image-col">
          <div className="at-image-stack">
            <AnimatePresence>
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.src + '-' + index}
                  initial={{
                    opacity: 0,
                    scale: 0.9,
                    rotate: randomRotations[index],
                    y: 0
                  }}
                  animate={{
                    opacity: isActive(index) ? 1 : 0.4,
                    scale: isActive(index) ? 1 : 0.93,
                    rotate: isActive(index) ? 0 : randomRotations[index],
                    zIndex: isActive(index)
                      ? 10
                      : testimonials.length + 2 - index,
                    y: isActive(index) ? 0 : 5,
                    pointerEvents: isActive(index) ? 'auto' : 'none'
                  }}
                  exit={{
                    opacity: 0,
                    scale: 0.9,
                    rotate: randomRotations[index],
                    y: -40
                  }}
                  transition={{
                    duration: 0.4,
                    ease: [0.23, 1, 0.32, 1]
                  }}
                  className="at-image-card"
                >
                  <img
                    src={testimonial.src}
                    alt={testimonial.name}
                    draggable={false}
                  />
                  {testimonial.live && (
                    <div className="at-badge-live">
                      <div className="at-live-dot"></div>
                      Live
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Right column: Testimonial details */}
        <div className="at-text-col">
          <div className="at-meta-container">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <h3 className="at-name">{testimonials[active].name}</h3>
                <p className="at-designation">{testimonials[active].designation}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="at-quote-container">
            <AnimatePresence mode="wait">
              <motion.p
                key={active}
                className="at-quote"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                {testimonials[active].quote.split(" ").map((word, wordIdx) => (
                  <motion.span
                    key={wordIdx}
                    initial={{ filter: "blur(4px)", opacity: 0, y: 5 }}
                    animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.2,
                      delay: wordIdx * 0.015,
                      ease: "easeOut"
                    }}
                    className="inline-block"
                    style={{ display: 'inline-block' }}
                  >
                    {word}&nbsp;
                  </motion.span>
                ))}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="at-controls">
            <button className="at-btn" onClick={handlePrev} aria-label="Previous Testimonial">
              <ArrowLeft size={20} strokeWidth={2.5} />
            </button>
            <button className="at-btn" onClick={handleNext} aria-label="Next Testimonial">
              <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
