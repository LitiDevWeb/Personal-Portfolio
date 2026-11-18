import React from "react";
import "./App.css";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";
import Navbar from "./components/Navbar";
import CommandPalette from "./components/CommandPalette";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";

function Site() {
  const { lang } = usePortfolio();

  return (
    <>
      <a className="skip-link" href="#main">
        {lang === "fr" ? "Aller au contenu principal" : "Skip to main content"}
      </a>
      <div className="app">
        <div className="app__bg" aria-hidden="true" />
        <div className="app__grid" aria-hidden="true" />
        <Navbar />
        <CommandPalette />
        <main id="main">
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
      <Chatbot />
    </>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <Site />
    </PortfolioProvider>
  );
}
