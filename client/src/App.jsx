// App.jsx — Root component
// Assembles all sections in a single scrollable page

import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

const App = () => (
  <ThemeProvider>
    {/* Fixed navigation bar */}
    <Navbar />

    {/* Main content — all sections in a single scrollable page */}
    <main>
      <Home />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>

    <Footer />
  </ThemeProvider>
);

export default App;
