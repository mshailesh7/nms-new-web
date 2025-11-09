import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import sustain360Image from '../assets/products-sustain360.png'
import arbortagImage from '../assets/products-arbortag.png'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export default function Products() {
  const sectionRef = useRef(null)
  const headingRef = useRef(null)
  const cardsRef = useRef(null)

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

    // Animate product cards
    const cardsAnim = gsap.fromTo(
      cardsRef.current.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2,
        stagger: 0.2,
        ease: 'power3.out',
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
      cardsAnim.scrollTrigger?.kill()
      cardsAnim.kill()
    }
  }, [])

  const products = [
    {
      name: 'Sustain360',
      description: 'Enterprise Carbon Intelligence Platform',
      image: sustain360Image,
      link: '#sustain360',
    },
    {
      name: 'ArborTag',
      description: 'Measure. Monitor. Sustain',
      image: arbortagImage,
      link: '#arbortag',
    },
  ]

  return (
    <section
      ref={sectionRef}
      id="products"
      className="pt-8 lg:pt-12 pb-8 lg:pb-12 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-main">
            Our Products
          </h2>
        </div>

        {/* Product Cards */}
        <div
          ref={cardsRef}
          className="grid md:grid-cols-2 gap-8 lg:gap-12 max-w-6xl mx-auto"
        >
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-mono-100 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
            >
              {/* Product Image with Play Button */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* Green Transparent Overlay */}
                <div className="absolute inset-0 bg-main/60"></div>
                {/* Play Button - Perfectly Centered */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <button className="px-6 py-3 bg-error rounded-lg flex items-center justify-center cursor-pointer transform hover:scale-110 transition-transform duration-300 shadow-2xl pointer-events-auto">
                    <svg
                      className="w-8 h-8 text-white ml-1"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Product Content - All Centered */}
              <div className="p-8 text-center">
                <h3 className="text-3xl font-bold text-main mb-3">
                  {product.name}
                </h3>
                <p className="text-body text-mono-700 mb-6">
                  {product.description}
                </p>
                <a
                  href={product.link}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white border-2 border-main text-main font-semibold rounded-lg hover:bg-main hover:text-white transition-all duration-300 group"
                >
                  Explore More
                  <svg
                    className="w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 17L17 7M17 7H7M17 7V17"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

