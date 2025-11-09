import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import heroImage from '../assets/hero-image.png'

export default function Hero() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const buttonsRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

    tl.fromTo(
      titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, delay: 0.8 }
    )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 },
        '-=0.5'
      )
      .fromTo(
        buttonsRef.current.children,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.2 },
        '-=0.4'
      )

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative bg-white pb-4 lg:pb-6"
    >
      {/* White container with reduced margins for more width */}
      <div className="container mx-auto px-2 sm:px-4 lg:px-6">
        <div
          className="relative h-[calc(100vh-6rem)] lg:h-[calc(100vh-8rem)] max-h-[calc(100vh-6rem)] lg:max-h-[calc(100vh-8rem)] flex items-center justify-start bg-cover bg-center bg-no-repeat rounded-lg overflow-hidden"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          {/* Dark overlay for better text readability */}
          {/* <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div> */}
          
          {/* Green gradient overlay (translucent) */}
          <div className="absolute inset-0 bg-gradient-to-r from-main/80 via-main/60 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 px-6 sm:px-8 lg:px-12 xl:px-16 py-12 lg:py-16">
            <div className="max-w-3xl">
              {/* Main Title */}
              <h1
                ref={titleRef}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight"
              >
                Innovation for a Sustainable Future
              </h1>

              {/* Subtitle */}
              <p
                ref={subtitleRef}
                className="text-lg sm:text-xl lg:text-2xl text-white mb-8 font-normal leading-relaxed"
              >
                We provide eco-friendly engineering solutions for sustainable solutions
              </p>

              {/* CTA Buttons */}
              <div ref={buttonsRef} className="flex flex-wrap gap-4">
                <a
                  href="#contact"
                  className="px-8 py-3 bg-white text-main font-semibold rounded-full border border-main hover:bg-white/90 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Work With Us
                </a>
                <a
                  href="#net-zero"
                  className="px-8 py-3 bg-main text-white font-semibold rounded-full hover:bg-main-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  Go Net Zero
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

