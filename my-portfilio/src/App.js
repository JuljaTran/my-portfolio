import './App.css';
import  Navbar from './components/Navbar';
import  Hero  from './components/Hero';
import  About  from './components/About';
import  Skills  from './components/Skills';
import  Projects from './components/Projects';
import  Contact from './components/Contact';
import  GradientBlobs  from './components/GradientBlob';
function App() {
  return (
    <div className='app-container relative'>
      <GradientBlobs />
      <header>
        <Navbar />
      </header>
      <main> 
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
