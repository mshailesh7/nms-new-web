import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import bgDesign from '../assets/bg-design.svg'
import leafIcon from '../assets/contact-us-leaf.svg'
import checkboxIcon from '../assets/contact-us-checkbox.svg'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Contact() {
  const sectionRef = useRef(null)
  const leftContentRef = useRef(null)
  const formRef = useRef(null)
  const [expandedFaq, setExpandedFaq] = useState(3) // Start with 4th FAQ expanded
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    companyEmail: '',
    phoneNumber: '',
    sustainabilityNeeds: [],
  })

  const faqs = [
    {
      question: 'What is carbon offsetting?',
      answer:
        'Carbon offsetting is a process where individuals or companies compensate for their carbon dioxide emissions by investing in projects that reduce or remove an equivalent amount of CO2 from the atmosphere. These projects can include reforestation, renewable energy initiatives, or carbon capture technologies.',
    },
    {
      question: 'What is a carbon credit market?',
      answer:
        'A carbon credit market is a trading system where carbon credits are bought and sold. One carbon credit typically represents one metric ton of CO2 equivalent that has been reduced, avoided, or removed from the atmosphere. Companies can purchase these credits to offset their emissions and meet their sustainability goals.',
    },
    {
      question: 'Why should you decarbonize?',
      answer:
        'Decarbonization is essential for combating climate change and meeting global emission reduction targets. It helps reduce environmental impact, improves operational efficiency, reduces energy costs, enhances brand reputation, ensures regulatory compliance, and positions companies for long-term sustainability in an increasingly carbon-conscious market.',
    },
    {
      question: 'How does being carbon neutral benefit me?',
      answer:
        'Being Carbon neutral will enhance your brand value and solidify customer trust giving you a competitive advantage in an environmentally conscious market. Mitigating risks against future regulations and the potential of new business opportunities in sustainability markets are other major benefits of going carbon neutral.',
    },
  ]

  const sustainabilityOptions = [
    'Need clarity on Scope 1, Scope 2, and Scope 3 emissions.',
    'Looking to make my company operations adhere to global sustainability standards.',
    'Need assistance mapping material topics to the GRI.',
    'Considering purchasing/retiring carbon credits to offset my company\'s emissions.',
    'Want to understand how to optimize my operational efficiency by leveraging my carbon data.',
  ]

  useEffect(() => {
    // Animate left content
    const leftAnim = gsap.fromTo(
      leftContentRef.current,
      { x: -50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Animate form
    const formAnim = gsap.fromTo(
      formRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      leftAnim.scrollTrigger?.kill()
      leftAnim.kill()
      formAnim.scrollTrigger?.kill()
      formAnim.kill()
    }
  }, [])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleCheckboxChange = (option) => {
    setFormData((prev) => {
      const needs = prev.sustainabilityNeeds.includes(option)
        ? prev.sustainabilityNeeds.filter((n) => n !== option)
        : [...prev.sustainabilityNeeds, option]
      return { ...prev, sustainabilityNeeds: needs }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission
    console.log('Form submitted:', formData)
  }

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-16 lg:py-24 relative w-full"
    >
      <div className="container mx-auto px-0 relative z-10">
        <div className="grid lg:grid-cols-2 gap-0 items-start">
          {/* Left Content Area */}
          <div ref={leftContentRef} className="space-y-8 px-4 sm:px-6 lg:px-8 xl:px-12 py-8 lg:py-12 relative">
            {/* Background pattern for left section only */}
            <div
              className="absolute inset-0 opacity-[0.09] pointer-events-none z-0 overflow-hidden"
              style={{
                backgroundImage: `url(${bgDesign})`,
                backgroundSize: 'cover',
                backgroundPosition: 'left bottom',
                backgroundRepeat: 'no-repeat',
              }}
            ></div>
            <div className="relative z-10">
            {/* Subtitle */}
            <p className="text-mono-600 text-sm lg:text-base">Contact Us</p>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-main">
              Connect With Us
            </h1>

            {/* Subtitle */}
            <p className="text-lg lg:text-xl text-mono-700">
              Initiate Your ESG Excellence Journey
            </p>

            {/* Key Features */}
            <div className="space-y-4 mt-8">
              {[
                'Our team of ESG experts is here to guide your organization through every step of the sustainability transformation.',
                'Explore our range of services from carbon footprint measurement to full ESG strategy development.',
                'Innovative tools and methodologies for accurate measurement and reporting.',
                'Let\'s create a roadmap that turns your environmental commitments into measurable achievements.',
              ].map((text, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-main/20 flex items-center justify-center mt-0.5">
                    <svg
                      className="w-4 h-4 text-main"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <p className="text-base lg:text-lg text-mono-700 leading-relaxed">
                    {text}
                  </p>
                </div>
              ))}
            </div>

            {/* FAQ Section */}
            <div className="mt-12">
              <h2 className="text-3xl lg:text-4xl font-bold text-main mb-6">
                Frequently Asked Questions
              </h2>
              <div className="space-y-0">
                {/* FAQ Questions with answers below each */}
                {faqs.map((faq, index) => (
                  <div
                    key={index}
                    className="border-t border-main/20 first:border-t-0"
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-4 lg:p-6 text-left hover:bg-mono-50/50 transition-colors duration-200"
                    >
                      <div className="flex items-center gap-4">
                        <img
                          src={leafIcon}
                          alt=""
                          className="w-5 h-5 flex-shrink-0"
                        />
                        <span className="text-base lg:text-lg font-medium text-mono-900">
                          {faq.question}
                        </span>
                      </div>
                      <svg
                        className={`w-5 h-5 text-mono-600 transform transition-transform duration-200 flex-shrink-0 ${
                          expandedFaq === index ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    
                    {/* Answer appears directly below each question in fixed height container */}
                    <div
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedFaq === index
                          ? 'max-h-[200px] opacity-100'
                          : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="px-4 lg:px-6 pb-4 lg:pb-6">
                        <p className="text-base lg:text-lg text-mono-700 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            </div>
          </div>

          {/* Right Form Area */}
          <div
            ref={formRef}
            className="bg-main rounded-3xl p-6 lg:p-8 xl:p-10 relative overflow-hidden"
            style={{
              background: 'linear-gradient(to bottom, #0A3124 0%, #0A3124 100%)',
            }}
          >
            {/* Form Content */}
            <div className="relative z-10">
              {/* Introductory Text */}
              <p className="text-white text-base lg:text-lg mb-8">
                Fill out the form and a sales or support expert will be in touch
                right away.
              </p>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* First Name and Last Name - Side by Side */}
                <div className="grid grid-cols-2 gap-4">
                  {/* First Name */}
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      First Name<span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder="Enter your first name here"
                      required
                      className="w-full px-4 py-3 bg-white rounded-lg text-mono-900 placeholder-mono-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                    />
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-white text-sm font-medium mb-2">
                      Last Name<span className="text-error">*</span>
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder="Enter your last name here"
                      required
                      className="w-full px-4 py-3 bg-white rounded-lg text-mono-900 placeholder-mono-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Company Name<span className="text-error">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    placeholder="Enter your company name here"
                    required
                    className="w-full px-4 py-3 bg-white rounded-lg text-mono-900 placeholder-mono-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                  />
                </div>

                {/* Company Email */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Company Email<span className="text-error">*</span>
                  </label>
                  <input
                    type="email"
                    name="companyEmail"
                    value={formData.companyEmail}
                    onChange={handleInputChange}
                    placeholder="Enter your company email here"
                    required
                    className="w-full px-4 py-3 bg-white rounded-lg text-mono-900 placeholder-mono-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label className="block text-white text-sm font-medium mb-2">
                    Phone Number<span className="text-error">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number here"
                    required
                    className="w-full px-4 py-3 bg-white rounded-lg text-mono-900 placeholder-mono-400 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-200"
                  />
                </div>

                {/* Sustainability Needs Section */}
                <div className="mt-8">
                  <h3 className="text-white text-lg lg:text-xl font-semibold mb-4">
                    How can we help you be more sustainable?
                  </h3>
                  <div className="space-y-3">
                    {sustainabilityOptions.map((option, index) => (
                      <label
                        key={index}
                        className="flex items-start gap-3 cursor-pointer group"
                      >
                        <div className="relative mt-1 flex-shrink-0">
                          <input
                            type="checkbox"
                            checked={formData.sustainabilityNeeds.includes(
                              option
                            )}
                            onChange={() => handleCheckboxChange(option)}
                            className="sr-only"
                          />
                          <img
                            src={checkboxIcon}
                            alt=""
                            className={`w-5 h-5 ${
                              formData.sustainabilityNeeds.includes(option)
                                ? 'opacity-100'
                                : 'opacity-50'
                            } transition-opacity duration-200`}
                          />
                        </div>
                        <span className="text-white text-sm lg:text-base leading-relaxed group-hover:text-white/90 transition-colors duration-200">
                          {option}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-8 px-6 py-4 bg-white text-mono-900 font-semibold rounded-lg hover:bg-white/90 transition-colors duration-300 shadow-lg"
                >
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

