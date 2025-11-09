import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Testimonials() {
  const sectionRef = useRef(null)
  const quoteRef = useRef(null)
  const contentRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      quote:
        'NatureMark Systems has been instrumental in helping us achieve our sustainability goals. Their innovative solutions and expert guidance have made a significant impact.',
      author: 'John Doe',
      position: 'CEO, Tech Corp',
    },
    {
      quote:
        'The ESG reporting platform from NMS has streamlined our compliance process and provided invaluable insights into our carbon footprint.',
      author: 'Jane Smith',
      position: 'Sustainability Director, Green Industries',
    },
    {
      quote:
        'Working with NatureMark Systems has transformed how we approach environmental sustainability. Their technology is cutting-edge and their team is exceptional.',
      author: 'Michael Chen',
      position: 'COO, Future Enterprises',
    },
  ]

  useEffect(() => {
    // Animate section on scroll
    const sectionAnim = gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      {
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

    // Animate quote marks
    const quoteAnim = gsap.fromTo(
      quoteRef.current,
      { scale: 0, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        delay: 0.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      sectionAnim.scrollTrigger?.kill()
      sectionAnim.kill()
      quoteAnim.scrollTrigger?.kill()
      quoteAnim.kill()
    }
  }, [])

  useEffect(() => {
    // Animate content when testimonial changes
    const contentAnim = gsap.fromTo(
      contentRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
    )

    return () => {
      contentAnim.kill()
    }
  }, [currentIndex])

  const handlePrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    )
  }

  const handleNext = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    )
  }

  return (
    <section
      ref={sectionRef}
      className="py-16 lg:py-24 bg-main relative overflow-hidden"
    >

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left: Video Placeholder */}
          <div className="flex justify-center lg:justify-start">
            <div className="w-full max-w-md aspect-video bg-mono-900 rounded-2xl shadow-2xl"></div>
          </div>

          {/* Right: Testimonial Content */}
          <div ref={contentRef} className="flex flex-col">
            {/* Quote Icon */}
            <div ref={quoteRef} className="mb-6">
              <svg
                className="w-16 h-16 lg:w-20 lg:h-20 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
              </svg>
            </div>

            {/* Quote Card */}
            <div className="bg-white rounded-3xl p-6 lg:p-8 shadow-2xl mb-6">
              <p className="text-lg lg:text-xl text-mono-800 leading-relaxed">
                "{testimonials[currentIndex].quote}"
              </p>
            </div>

            {/* Author Info */}
            <div className="bg-white rounded-full px-6 py-3 inline-block shadow-lg self-start mb-6">
              <p className="text-main font-bold">
                {testimonials[currentIndex].author}
              </p>
              <p className="text-mono-600 text-sm">
                {testimonials[currentIndex].position}
              </p>
            </div>

            {/* Navigation Arrows */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center transition-colors duration-300 backdrop-blur-sm"
                aria-label="Previous testimonial"
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 bg-white hover:bg-white/90 rounded-full flex items-center justify-center transition-colors duration-300 shadow-lg"
                aria-label="Next testimonial"
              >
                <svg
                  className="w-6 h-6 text-main"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

