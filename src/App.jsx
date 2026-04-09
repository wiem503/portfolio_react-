import "./index.css";
import Navbar    from "./components/Navbar";
import Hero      from "./components/Hero";
import Skills    from "./components/Skills";
import Projects  from "./components/Projects";
import Education from "./components/Education";
import Contact   from "./components/Contact";

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Contact />
      <footer className="footer">
        <p>© 2026 Wiem Chaabeni · Fait avec passion 🚀</p>
      </footer>
    </>
  );
}
