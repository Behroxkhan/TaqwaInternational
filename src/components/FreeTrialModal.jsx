import React, { useEffect } from 'react'
import { X } from 'lucide-react'

const FreeTrialModal = ({ isOpen, onClose }) => {
  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <h2>Start Free Trial!</h2>
          <p>
            Ready to begin your journey? Enter your details below, and our team will contact you to schedule your complimentary session.
          </p>
        </div>

        <form className="modal-form" onSubmit={(e) => { e.preventDefault(); onClose(); alert('Request submitted successfully!'); }}>
          <div className="form-group">
            <label className="form-label">Name</label>
            <input type="text" className="form-input" placeholder="Your Name" required />
          </div>

          <div className="form-group">
            <label className="form-label">
              Phone/Mobile <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input type="tel" className="form-input" placeholder="Mobile Number" required />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input type="email" className="form-input" placeholder="Email Address" required />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>Submit</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default FreeTrialModal
