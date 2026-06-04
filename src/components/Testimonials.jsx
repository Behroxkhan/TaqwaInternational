import React from 'react'
import { Star } from 'lucide-react'

const Testimonials = () => {
  const testimonials = [
    { quote: "My kids look forward to every class. The teachers are patient, kind, and truly caring. Best decision we made for our family.", initial: "F", name: "Fatima S.", title: "Parent of two" },
    { quote: "I always wanted to perfect my Tajweed. Sheikh Abdullah broke it down so beautifully. I'm reciting better than ever, alhamdulillah.", initial: "A", name: "Ahmad R.", title: "Adult learner" },
    { quote: "Finally found female tutors I trust. The flexibility lets me study around my work and family. Highly recommend to every sister.", initial: "K", name: "Khadija M.", title: "Sister, UK" }
  ]

  return (
    <section className="section-padding container" style={{ background: 'var(--clr-gray-50)', borderRadius: 'var(--radius-2xl)' }}>
      <div className="text-center mb-12">
        <div className="badge">Testimonials</div>
        <h2 className="section-title">Loved by families around the world</h2>
      </div>

      <div className="grid-3">
        {testimonials.map((test, idx) => (
          <div key={idx} style={{ background: 'var(--clr-white)', padding: '2.5rem', borderRadius: 'var(--radius-xl)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', position: 'relative' }}>
            <div style={{ display: 'flex', gap: '0.25rem', color: '#f59e0b', marginBottom: '1rem' }}>
              {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p style={{ color: 'var(--clr-gray-700)', fontSize: '1rem', fontStyle: 'italic', marginBottom: '2rem' }}>
              "{test.quote}"
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '40px', height: '40px', background: 'var(--clr-teal-600)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600 }}>
                {test.initial}
              </div>
              <div>
                <div style={{ fontWeight: 600, color: 'var(--clr-gray-900)' }}>{test.name}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--clr-gray-500)' }}>{test.title}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Testimonials
