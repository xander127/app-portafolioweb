import { Navbar } from './components/navbar.jsx'
import { Home } from './components/home.jsx'
import { About } from './components/about.jsx'
import { Projects } from './components/projects.jsx'
import { Contact } from './components/contact.jsx'
import { Footer } from './components/footer.jsx'

import './App.css'

function App() {
  return (
    <>
      <Navbar />
      <Home />
      <About />
      <Projects />
      <Contact />
      <Footer />
    </>
  )
}

export default App
