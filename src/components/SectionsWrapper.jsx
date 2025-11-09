import bgDesign from '../assets/bg-design.svg'

export default function SectionsWrapper({ children }) {
  return (
    <div className="relative bg-white">
      {/* Single continuous background pattern for all three sections */}
      <div 
        className="absolute inset-0 opacity-[0.09] pointer-events-none"
        style={{
          backgroundImage: `url(${bgDesign})`,
          backgroundSize: 'cover',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
          top: "10%",
          left: "30%"
        }}
      ></div>
      {children}
    </div>
  )
}

