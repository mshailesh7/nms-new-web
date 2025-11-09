import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import Header from './Header'
import Footer from './Footer'

export default function Layout({ children }) {
  const contentRef = useRef(null)

  useEffect(() => {
    // Animate main content on mount
    const contentAnim = gsap.fromTo(
      contentRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.6, delay: 0.3, ease: 'power2.out' }
    )

    return () => {
      contentAnim.kill()
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main ref={contentRef} className="flex-1 pt-16 lg:pt-20">
        {children}
      </main>
      <Footer />
    </div>
  )
}

