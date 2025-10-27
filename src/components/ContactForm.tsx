'use client'

import { useState } from 'react'
import { toast } from 'react-toastify'

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    try {
      const response = await fetch('/api/message', {
        method: 'POST',
        body: formData,
      })

      const result = await response.json()

      if (response.ok) {
        toast.success('Message sent successfully! We\'ll get back to you within 24 hours.', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
        // Reset form
        e.currentTarget.reset()
      } else {
        toast.error(result.error || 'Failed to send message', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
      }
    } catch (error) {
      toast.error('Network error. Please try again.', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <h2 className="font-serif text-3xl font-bold text-navy-900 mb-6">
        Send us a Message
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="firstName" className="block text-sm font-medium text-navy-700 mb-2">
              First Name *
            </label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              required
              className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
              placeholder="Your first name"
            />
          </div>
          <div>
            <label htmlFor="lastName" className="block text-sm font-medium text-navy-700 mb-2">
              Last Name *
            </label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              required
              className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
              placeholder="Your last name"
            />
          </div>
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-navy-700 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
            placeholder="your.email@example.com"
          />
        </div>
        
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-navy-700 mb-2">
            Company/Organisation
          </label>
          <input
            type="text"
            id="company"
            name="company"
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
            placeholder="Your company name"
          />
        </div>
        
        <div>
          <label htmlFor="inquiry" className="block text-sm font-medium text-navy-700 mb-2">
            Type of Inquiry
          </label>
          <select
            id="inquiry"
            name="inquiry"
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
          >
            <option value="">Select an option</option>
            <option value="employer">I&apos;m an employer looking to hire</option>
            <option value="paralegal">I&apos;m a paralegal seeking opportunities</option>
            <option value="academy">I&apos;m interested in Paralete Academy</option>
            <option value="partnership">I&apos;m interested in partnership opportunities</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="subjectArea" className="block text-sm font-medium text-navy-700 mb-2">
            Subject Area
          </label>
          <select
            id="subjectArea"
            name="subjectArea"
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
          >
            <option value="">Select your area of expertise</option>
            <option value="corporate">Corporate Law</option>
            <option value="litigation">Litigation</option>
            <option value="real-estate">Real Estate</option>
            <option value="intellectual-property">Intellectual Property</option>
            <option value="employment">Employment Law</option>
            <option value="family">Family Law</option>
            <option value="criminal">Criminal Law</option>
            <option value="immigration">Immigration Law</option>
            <option value="tax">Tax Law</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="experience" className="block text-sm font-medium text-navy-700 mb-2">
            Years of Experience
          </label>
          <select
            id="experience"
            name="experience"
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
          >
            <option value="">Select your experience level</option>
            <option value="0-1">0-1 years</option>
            <option value="2-3">2-3 years</option>
            <option value="4-5">4-5 years</option>
            <option value="6-10">6-10 years</option>
            <option value="10+">10+ years</option>
          </select>
        </div>

        <div>
          <label htmlFor="cv" className="block text-sm font-medium text-navy-700 mb-2">
            Upload CV (Optional)
          </label>
          <input
            type="file"
            id="cv"
            name="cv"
            accept=".pdf,.doc,.docx"
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-electric-50 file:text-electric-700 hover:file:bg-electric-100"
          />
          <p className="text-navy-500 text-sm mt-1">Accepted formats: PDF, DOC, DOCX (Max 10MB)</p>
        </div>
        
        <div>
          <label htmlFor="message" className="block text-sm font-medium text-navy-700 mb-2">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            className="w-full px-4 py-3 border border-navy-300 rounded-md focus:ring-electric-500 focus:border-electric-500 text-navy-900"
            placeholder="Tell us about your needs and how we can help..."
          ></textarea>
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-electric-600 hover:bg-electric-700 disabled:bg-electric-400 text-white font-semibold py-3 px-6 rounded-md transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </>
          )}
        </button>
      </form>
    </div>
  )
}
