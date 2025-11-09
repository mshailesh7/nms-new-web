import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import iiswbmLogo from '../assets/accreditations-1.svg'
import ciiLogo from '../assets/accreditations-2.svg'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Accreditations() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const descRef = useRef(null)
  const logosRef = useRef(null)

  useEffect(() => {
    // Animate heading
    const headingAnim = gsap.fromTo(
      headingRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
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

    // Animate description
    const descAnim = gsap.fromTo(
      descRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0,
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

    // Animate logos
    const logosAnim = gsap.fromTo(
      logosRef.current.children,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        delay: 0.4,
        stagger: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      headingAnim.scrollTrigger?.kill()
      headingAnim.kill()
      descAnim.scrollTrigger?.kill()
      descAnim.kill()
      logosAnim.scrollTrigger?.kill()
      logosAnim.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="pt-8 lg:pt-12 pb-8 lg:pb-12 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-8">
          <h2 className="text-4xl lg:text-5xl font-bold text-main">
            Our Accreditations
          </h2>
        </div>

        {/* Description */}
        <div ref={descRef} className="text-center max-w-4xl mx-auto mb-16">
          <p className="text-lg lg:text-xl text-mono-800 leading-relaxed">
            Our accreditations reinforce our commitment to standards-aligned
            sustainability, trusted environmental data, and rigorous methodologies
            assuring clients reliable, transparent, and compliance-ready solutions
            backed by proven expertise.
          </p>
        </div>

        {/* Logos */}
        <div
          ref={logosRef}
          className="flex flex-wrap justify-center items-center gap-8 lg:gap-12"
        >
          {/* IISWBM Logo */}
          <div className="bg-gray-300 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center">
            <img
              src={iiswbmLogo}
              alt="IISWBM Certification"
              className="w-32 h-32 lg:w-40 lg:h-40 mb-4 object-contain"
            />
            {/* <p className="text-main font-bold text-base lg:text-lg">IISWBM</p> */}
          </div>

          {/* CII Logo */}
          <div className="bg-gray-300 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col items-center justify-center">
            <img
              src={ciiLogo}
              alt="CII - Confederation of Indian Industry"
              className="w-32 h-32 lg:w-40 lg:h-40 mb-4 object-contain"
            />
            {/* <p className="text-main font-normal text-sm lg:text-base text-center">
              Confederation of Indian Industry
            </p> */}
          </div>
        </div>
      </div>
    </section>
  )
}

