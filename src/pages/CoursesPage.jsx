import React, { useEffect } from 'react'
import Courses from '../components/Courses'
import ContactUs from '../components/ContactUs'

const CoursesPage = ({ openModal }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div style={{ paddingTop: '2rem' }}></div>
      <Courses openModal={openModal} isPreview={false} />
      <ContactUs />
    </>
  )
}

export default CoursesPage
