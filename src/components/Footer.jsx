import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import footerBg from '../assets/footer.svg'

// Register ScrollTrigger plugin
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Footer() {
  const footerRef = useRef(null)
  const columnsRef = useRef(null)

  useEffect(() => {
    // Animate footer on scroll into view or show immediately if near bottom
    const footerAnim = gsap.fromTo(
      footerRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 95%',
          toggleActions: 'play none none none',
        },
        immediateRender: false,
      }
    )

    // Check if footer is already in view on mount (for shorter pages like Contact)
    const checkFooterVisibility = () => {
      if (footerRef.current) {
        const rect = footerRef.current.getBoundingClientRect()
        const isInView = rect.top < window.innerHeight * 1.2
        if (isInView) {
          gsap.set(footerRef.current, { y: 0, opacity: 1 })
          // Also trigger the animation immediately
          footerAnim.play(0)
        }
      }
    }
    
    // Check immediately and after a short delay
    checkFooterVisibility()
    setTimeout(checkFooterVisibility, 100)

    // Animate columns
    let columnsAnim = null
    if (columnsRef.current) {
      columnsAnim = gsap.fromTo(
        columnsRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          delay: 0.2,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      )
    }

    return () => {
      footerAnim.scrollTrigger?.kill()
      footerAnim.kill()
      if (columnsAnim) {
        columnsAnim.scrollTrigger?.kill()
        columnsAnim.kill()
      }
    }
  }, [])

  const navigationLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Services', href: '#services' },
    { label: 'Connect With Us', href: '#connect' },
    { label: 'About Us', href: '#about' },
  ]

  const servicesLinks = [
    { label: 'ESG Reporting', href: '#esg' },
    { label: 'GHG Reporting', href: '#ghg' },
    { label: 'Carbon Credit', href: '#carbon' },
    { label: 'Sustain360', href: '#sustain360', badge: 'Beta' },
  ]

  const legalLinks = [
    { label: 'Term of Services', href: '#terms' },
    { label: 'Privacy Policy', href: '#privacy' },
  ]

  return (
    <footer ref={footerRef} className="mt-auto px-1 sm:px-2 lg:px-4 py-8 lg:py-12">
      <div className="max-w-[98%] mx-auto bg-main text-white rounded-3xl relative overflow-hidden">
        <div className="relative z-10 px-4 sm:px-6 lg:px-8 pt-12 lg:pt-14 pb-0">
          <div
            ref={columnsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-8 ml-8 sm:ml-12 lg:ml-36"
          >
          {/* Navigation Column */}
          <div>
            <h3 className="text-h3-large mb-4">Navigation</h3>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-body text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h3 className="text-h3-large mb-4">Services</h3>
            <ul className="space-y-3">
              {servicesLinks.map((link, index) => (
                <li key={index} className="flex items-center gap-2">
                  <a
                    href={link.href}
                    className="text-body text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                  {link.badge && (
                    <span className="text-xs bg-error px-2 py-0.5 rounded-full">
                      {link.badge}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="text-h3-large mb-4">Legal</h3>
            <ul className="space-y-3">
              {legalLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-body text-white/80 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-h3-large mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:naturemarksystems@gmail.com"
                  className="text-body text-white/80 hover:text-white transition-colors duration-200"
                >
                  naturemarksystems@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+919833363372"
                  className="text-body text-white/80 hover:text-white transition-colors duration-200"
                >
                  +91 9833363372
                </a>
              </li>
            </ul>
          </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-white/20 pt-8 mt-8 ml-8 sm:ml-12 lg:ml-36">
            <p className="text-caption text-white/60">
              © 2025 All Rights Reserved.
            </p>
          </div>

          {/* Footer Logo Image */}
          <div className="mt-2 w-full -mx-4 sm:-mx-6 lg:-mx-8 -mb-0">
            <img
              src={footerBg}
              alt="NatureMark Systems"
              className="w-full ml-8 h-auto object-cover"
              style={{
                objectPosition: 'center bottom',
                display: 'block',
                width: '100%',
              }}
            />
          </div>
        </div>
      </div>
    </footer>
  )
}

