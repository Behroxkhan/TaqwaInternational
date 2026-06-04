import React, { useEffect } from 'react'
import ContactUs from '../components/ContactUs'
import FAQ from '../components/FAQ'

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div style={{ paddingTop: '2rem' }}></div>
      <ContactUs />
      <FAQ />
    </>
  )
}

export default ContactPage
