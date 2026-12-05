import { lazy, Suspense } from "react";
import CursorWand from "./components/CursorWand";
import ScrollProgress from "./components/ScrollProgress";
import RoboCat from "./components/RoboCat";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Terminal from "./components/Terminal";
import Hobbies from "./components/Hobbies";
import Footer from "./components/Footer";

const Photography = lazy(() => import("./components/Photography"));

export default function App() {
  return (
    <>
      <CursorWand />
      <ScrollProgress />
      <RoboCat />
      <div className="relative">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Terminal />
          <Hobbies />
          <section id="photography" className="mx-auto max-w-6xl px-6 py-28">
            <Suspense fallback={<div className="h-96" />}>
              <Photography />
            </Suspense>
          </section>
        </main>
        <Footer />
      </div>
    </>
  );
}
