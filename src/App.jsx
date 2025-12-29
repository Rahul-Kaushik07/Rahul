import React, { useState } from "react";
import CustomCursor from "./components/CustomCursor";
import IntroAnimation from "./components/IntroAnimation";
import Navbar from "./components/Navbar";
import Contact from "./sections/Contact";
import Journey from "./sections/Journey";
import Footer from "./sections/Footer";
import Home from "./sections/Home";
import Project from "./sections/Project";
import Expertise from "./sections/Expertise";

export default function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <>
      {!introDone && (
        <IntroAnimation onFinish={() => setIntroDone(true)} />
      )}

      {introDone && (
        <div className="relative gradient text-white">
          <CustomCursor />
          {/* <ParticlesBackground /> */}
          
          <Navbar />
          <Home />
          <Expertise />
          <Project />
          <Journey/>
          <Contact />
          <Footer />
        </div>
      )}
    </>
  );
}
