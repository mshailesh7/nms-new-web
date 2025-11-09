import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Clients() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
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

    // Animate logo placeholders
    const logosAnim = gsap.fromTo(
      logosRef.current.children,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        delay: 0.2,
        stagger: 0.1,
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
      logosAnim.scrollTrigger?.kill()
      logosAnim.kill()
    }
  }, [])

  // Placeholder client logos (can be replaced with actual logos later)
  const clientCount = 12

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-20 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-main">
            Our Clients
          </h2>
        </div>

        {/* Client Logos Horizontal Scroll */}
        <div className="relative overflow-hidden">
          <div
            ref={logosRef}
            className="flex gap-6 lg:gap-8 overflow-x-auto pb-4 scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {Array.from({ length: clientCount }).map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-32 h-24 sm:w-40 sm:h-28 lg:w-48 lg:h-32 bg-mono-100 rounded-2xl flex items-center justify-center hover:bg-mono-200 transition-colors duration-300 shadow-md hover:shadow-lg"
              >
                {/* Placeholder - Replace with actual client logos */}
                <div className="text-mono-400 text-center">
                  <svg
                    className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 mx-auto"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

