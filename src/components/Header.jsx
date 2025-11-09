import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { gsap } from 'gsap'
import logo from '../assets/nms-web-logo.svg'

export default function Header() {
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const navRef = useRef(null)
  const location = useLocation()
  const [activeNav, setActiveNav] = useState('Home')

  useEffect(() => {
    // Animate header on mount
    const headerAnim = gsap.fromTo(
      headerRef.current,
      { y: -100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    )

    // Animate logo
    const logoAnim = gsap.fromTo(
      logoRef.current,
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, delay: 0.2, ease: 'back.out(1.7)' }
    )

    // Animate navigation items
    const navAnim = gsap.fromTo(
      navRef.current.children,
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, delay: 0.4, stagger: 0.1, ease: 'power2.out' }
    )

    // Handle scroll to update active nav with throttling (only on homepage)
    let ticking = false
    const handleScroll = () => {
      if (location.pathname !== '/') return // Only handle scroll on homepage
      
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['home', 'about', 'products']
          const scrollPosition = window.scrollY + 100

          for (const section of sections) {
            const element = document.getElementById(section)
            if (element) {
              const { offsetTop, offsetHeight } = element
              if (
                scrollPosition >= offsetTop &&
                scrollPosition < offsetTop + offsetHeight
              ) {
                const sectionName = section === 'home' ? 'Home' : 
                                   section === 'about' ? 'About Us' :
                                   'Products'
                setActiveNav(sectionName)
                break
              }
            }
          }
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      headerAnim.kill()
      logoAnim.kill()
      navAnim.kill()
    }
  }, [location])

  const navItems = [
    { label: 'Home', href: '/', isHash: false },
    { label: 'About Us', href: '#about', isHash: true },
    { label: 'Products', href: '#products', isHash: true },
    { label: 'Contact', href: '/contact', isHash: false },
  ]

  useEffect(() => {
    // Update active nav based on route
    if (location.pathname === '/contact') {
      setActiveNav('Contact')
    } else if (location.pathname === '/') {
      setActiveNav('Home')
    }
  }, [location])

  const handleNavClick = (label) => {
    setActiveNav(label)
  }

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <div ref={logoRef}>
              <img
                src={logo}
                alt="Naturemark Systems"
                className="h-8 sm:h-10 lg:h-12 w-auto"
              />
            </div>
          </Link>

          {/* Navigation - Centered */}
          <nav
            ref={navRef}
            className="hidden md:flex items-center gap-8 lg:gap-12 absolute left-1/2 transform -translate-x-1/2"
          >
            {navItems.map((item, index) =>
              item.isHash ? (
                <a
                  key={index}
                  href={item.href}
                  onClick={() => handleNavClick(item.label)}
                  className={`text-lg transition-colors duration-200 ${
                    activeNav === item.label
                      ? 'text-main font-bold'
                      : 'text-mono-900 font-medium hover:text-main'
                  }`}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={index}
                  to={item.href}
                  onClick={() => handleNavClick(item.label)}
                  className={`text-lg transition-colors duration-200 ${
                    activeNav === item.label
                      ? 'text-main font-bold'
                      : 'text-mono-900 font-medium hover:text-main'
                  }`}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

