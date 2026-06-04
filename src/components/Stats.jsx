import React from 'react'

const Stats = () => {
  const stats = [
    { value: '10+', label: 'Expert Teachers' },
    { value: '24/7', label: 'Flexible Schedule' },
    { value: '24/7', label: 'Support Available' },
    { value: '95%', label: 'Parent Satisfaction' }
  ]

  return (
    <section className="container" style={{ paddingBottom: '4rem' }}>
      <style>{`
        .stat-card {
          text-align: center;
          padding: 2rem 1.5rem;
          border-radius: 16px;
          border: 2px solid var(--clr-gray-100);
          background: var(--clr-white);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          cursor: default;
        }
        .stat-card::before {
          content: '';
          position: absolute;
          top: 12%;
          left: 0;
          width: 5px;
          height: 76%;
          background: var(--clr-teal-600);
          border-radius: 0 4px 4px 0;
          transform: scaleY(0);
          transition: transform 0.3s ease;
        }
        .stat-card:hover {
          border-color: var(--clr-teal-600);
          box-shadow: 0 8px 24px rgba(13, 148, 136, 0.12);
          transform: translateY(-2px);
        }
        .stat-card:hover::before {
          transform: scaleY(1);
        }
        @media (max-width: 480px) {
          .stat-card {
            padding: 1.5rem 1rem;
          }
        }
      `}</style>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))', gap: '1.5rem' }}>
        {stats.map((stat, idx) => (
          <div key={idx} className="stat-card">
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--clr-teal-600)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>{stat.value}</div>
            <div style={{ color: 'var(--clr-gray-900)', fontSize: '1rem', fontWeight: 600 }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Stats
