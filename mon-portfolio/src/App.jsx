import './App.css'
import Background from './components/Background'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'

function App() {


  return (
    <div className='h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth'>
    <Background>
      <Navbar />
      <Hero />
      <About />
      <Projects/>
      <Skills />
    </Background>
    </div>
  );
}

export default App
