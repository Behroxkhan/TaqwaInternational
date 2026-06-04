import React from 'react'

const Teachers = () => {
  const teachers = [
    { initial: 'A', name: 'Sheikh Abdullah', subject: 'Tajweed & Hifz', exp: '12+ yrs', uni: 'Al-Azhar' },
    { initial: 'A', name: 'Ustadha Aisha', subject: 'Kids & Sisters', exp: '8+ yrs', uni: 'Madinah Univ.' },
    { initial: 'Y', name: 'Sheikh Yusuf', subject: 'Tafseer & Arabic', exp: '15+ yrs', uni: 'Al-Azhar' },
    { initial: 'M', name: 'Ustadha Maryam', subject: 'Noorani Qaida', exp: '6+ yrs', uni: 'IIUI' }
  ]

  return (
    <section id="teachers" className="section-padding container">
      <div className="text-center mb-12">
        <div className="badge">Our Teachers</div>
        <h2 className="section-title">Meet your certified Quran tutors</h2>
      </div>

      <div className="grid-4">
        {teachers.map((teacher, idx) => (
          <div key={idx} style={{ padding: '2rem', textAlign: 'center', background: 'var(--clr-white)', border: '1px solid var(--clr-gray-100)', borderRadius: 'var(--radius-xl)', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '80px', height: '80px', background: 'var(--clr-teal-100)', color: 'var(--clr-teal-700)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700, margin: '0 auto 1.5rem' }}>
              {teacher.initial}
            </div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: 'var(--clr-gray-900)', marginBottom: '0.25rem' }}>{teacher.name}</h3>
            <p style={{ color: 'var(--clr-teal-600)', fontWeight: 500, marginBottom: '1rem' }}>{teacher.subject}</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', color: 'var(--clr-gray-500)', fontSize: '0.875rem' }}>
              <span>{teacher.exp}</span>
              <span>•</span>
              <span>{teacher.uni}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Teachers
