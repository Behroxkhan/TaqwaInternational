import React from 'react'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Courses from '../components/Courses'
import HowItWorks from '../components/HowItWorks'
import StudentVideos from '../components/StudentVideos'
import FAQ from '../components/FAQ'
import WhyUs from '../components/WhyUs'
import ContactUs from '../components/ContactUs'
import CTA from '../components/CTA'

const Home = ({ openModal }) => {
  return (
    <>
      <Hero openModal={openModal} />
      <Stats />
      <Courses openModal={openModal} isPreview={true} />
      <WhyUs openModal={openModal} />
      <HowItWorks openModal={openModal} />
      <StudentVideos openModal={openModal} />
      <ContactUs />
      <FAQ />
      <CTA openModal={openModal} />
    </>
  )
}

export default Home
