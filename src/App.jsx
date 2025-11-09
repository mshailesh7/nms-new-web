import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Hero from './components/Hero'
import AboutUs from './components/AboutUs'
import Accreditations from './components/Accreditations'
import Products from './components/Products'
import Testimonials from './components/Testimonials'
import Clients from './components/Clients'
import Contact from './components/Contact'
import SectionsWrapper from './components/SectionsWrapper'

function Home() {
  return (
    <>
      <Hero />
      <SectionsWrapper>
        <AboutUs />
        <Accreditations />
        <Products />
      </SectionsWrapper>
      <Testimonials />
      <Clients />
    </>
  )
}

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </Router>
  )
}
