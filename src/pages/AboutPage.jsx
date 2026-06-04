import React, { useEffect } from 'react'
import WhyUs from '../components/WhyUs'
import Teachers from '../components/Teachers'
import Testimonials from '../components/Testimonials'

const AboutPage = ({ openModal }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div style={{ paddingTop: '2rem' }}></div>
      <WhyUs openModal={openModal} />
      <Teachers />
      <Testimonials />
    </>
  )
}

export default AboutPage
