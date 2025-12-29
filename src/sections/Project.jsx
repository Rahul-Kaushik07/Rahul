import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";

// ===== Desktop Images =====
import img1 from "../assets/img1.JPG";
import img2 from "../assets/img2.JPG";


// ===== Mobile Images =====
import photo1 from "../assets/photo1.JPG";
import photo2 from "../assets/photo2.PNG";


// =============================
// Mobile Detect Hook (React Safe)
// =============================
function useIsMobile(query = "(max-width: 639px)") {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const media = window.matchMedia(query);
    const listener = () => setIsMobile(media.matches);

    listener(); // initial
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, [query]);

  return isMobile;
}

// =============================
// Projects Component (React JSX)
// =============================
export default function Projects() {
  const isMobile = useIsMobile();
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const projects = useMemo(
    () => [
      {
        title: "Dcrust Website",
        link: "",
        bgColor: "#0b1c2d",
        image: isMobile ? photo1 : img1,
      },
      {
        title: "RANSOMWARE",
        link: "",
        bgColor: "#120000",
        image: isMobile ? photo2 : img2,
      },
    ],
    [isMobile]
  );

  // ===== Scroll Logic =====
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const steps = projects.map((_, i) => (i + 1) / projects.length);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const index = steps.findIndex((t) => v <= t);
    setActiveIndex(index === -1 ? steps.length - 1 : index);
  });

  const activeProject = projects[activeIndex];

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative text-white"
      style={{
        height: `${projects.length * 100}vh`,
        backgroundColor: activeProject.bgColor,
        transition: "background-color 400ms ease",
      }}
    >
      <div className="sticky top-0 h-screen flex flex-col items-center justify-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-10">My Work</h2>

        <div className="relative w-full flex items-center justify-center">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`absolute transition-all duration-500 ${
                activeIndex === idx
                  ? "opacity-100 scale-100 z-20"
                  : "opacity-0 scale-90 z-0"
              }`}
              style={{ width: "85%", maxWidth: "1200px" }}
            >
              <AnimatePresence mode="wait">
                {activeIndex === idx && (
                  <motion.a
                    key={project.title}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5 }}
                    className="block rounded-2xl overflow-hidden shadow-2xl"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[60vh] sm:h-[70vh] object-cover"
                    />

                    <div className="absolute inset-0 bg-black/30 flex items-end">
                      <div className="p-6">
                        <h3 className="text-2xl sm:text-3xl font-semibold">
                          {project.title}
                        </h3>
                        <p className="text-sm opacity-80">Click to visit</p>
                      </div>
                    </div>
                  </motion.a>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
