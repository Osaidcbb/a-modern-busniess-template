import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeatureCards from './components/FeatureCards'
import WhoCanJoin from './components/WhoCanJoin'
import HowItWorks from './components/HowItWorks'
import PopularCourses from './components/PopularCourses'
import Achievements from './components/Achievements'
import Mentors from './components/Mentors'
import Certifications from './components/Certifications'
import Footer from './components/Footer'

function App() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeatureCards />
        <WhoCanJoin />
        <HowItWorks />
        <PopularCourses />
        <Achievements />
        <Mentors />
        <Certifications />
      </main>
      <Footer />
    </div>
  )
}

export default App
