import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Services />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </>
  )
}
export default App


/*
  npm create vite@latest
  project Name:- ......
  framework:- .....
  variant:-.....
  -yes
  Running==>> npm run dev
  node_modules ===>>> npm install || npm i
*/
