import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import aboutImage from '../assets/about-us.svg'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function AboutUs() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const contentRef = useRef(null)
  const imageRef = useRef(null)
  const videoButtonRef = useRef(null)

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

    // Animate content
    const contentAnim = gsap.fromTo(
      contentRef.current,
      { x: -50, opacity: 0 },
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

    // Animate image
    const imageAnim = gsap.fromTo(
      imageRef.current,
      { x: 50, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    // Animate video button
    const buttonAnim = gsap.fromTo(
      videoButtonRef.current,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        delay: 0.6,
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
      contentAnim.scrollTrigger?.kill()
      contentAnim.kill()
      imageAnim.scrollTrigger?.kill()
      imageAnim.kill()
      buttonAnim.scrollTrigger?.kill()
      buttonAnim.kill()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="pt-8 lg:pt-12 pb-8 lg:pb-12 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading - Larger than NatureMark Systems */}
        <div ref={headingRef} className="text-center mb-12 lg:mb-16">
          <h2 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-main">
            About Us
          </h2>
        </div>

        {/* Content Grid - Image aligns with text content */}
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {/* Left Content */}
          <div ref={contentRef} className="flex flex-col h-full">
            <h3 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-main mb-6">
              NatureMark Systems
            </h3>
            <p className="text-lg lg:text-xl text-mono-800 mb-8 leading-relaxed">
              At NMS, we combine AI, IoT, and smart data analytics to help
              companies achieve ESG compliance, reduce carbon footprints, and
              transform environmental impact into a competitive advantage.
            </p>

            {/* Video Button */}
            <div
              ref={videoButtonRef}
              className="flex items-center gap-4 group cursor-pointer mt-auto"
            >
              <div className="w-16 h-16 bg-main rounded-full flex items-center justify-center group-hover:bg-main-600 transition-colors duration-300 shadow-lg flex-shrink-0">
                <svg
                  className="w-6 h-6 text-white ml-1"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <div>
                <p className="text-mono-800 font-medium">
                  Find out how our company was
                </p>
                <p className="text-mono-800 font-medium">
                  founded and grow.{' '}
                  <span className="text-graph font-semibold hover:underline">
                    Watch video.
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Image - Matches text content height */}
          <div ref={imageRef} className="flex justify-center lg:justify-end h-full">
            <img
              src={aboutImage}
              alt="About NatureMark Systems"
              className="h-full w-auto object-contain max-w-xs lg:max-w-sm"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

