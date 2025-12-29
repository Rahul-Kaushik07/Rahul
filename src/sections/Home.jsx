import React, { useMemo, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedin, FaGithub } from "react-icons/fa"; // ✅ React Icons Added
import avator from "../assets/avator.png";

// Social Links (REACT ICONS)
const social = [
  {
    name: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com/in/rahul-kaushik07",
  },
  {
    name: "GitHub",
    Icon: FaGithub,
    href: "https://github.com/rahul-kaushik07",
  },
];

// Glow Effect
const glowVariants = {
  initial: { scale: 1, y: 0, filter: "drop-shadow(0 0 0px rgba(0,0,0,0))" },
  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 8px rgba(13,88,204,0.9)) drop-shadow(0 0 18px rgba(16,185,129,0.8))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },
  tap: { scale: 0.95, y: 0, transition: { duration: 0.08 } },
};

export default function Home() {
  const roles = useMemo(() => ["Cyber Security Analyst", "Penetration Tester"], []);
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing Effect Logic
  useEffect(() => {
    const current = roles[index];

    const timeout = setTimeout(() => {
      if (!deleting && subIndex < current.length) {
        setSubIndex((v) => v + 1);
      } else if (!deleting && subIndex === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && subIndex > 0) {
        setSubIndex((v) => v - 1);
      } else if (deleting && subIndex === 0) {
        setDeleting(false);
        setIndex((p) => (p + 1) % roles.length);
      }
    }, deleting ? 40 : 60);

    return () => clearTimeout(timeout);
  }, [roles, index, subIndex, deleting]);

  return (
    <section id="home" className="w-full h-screen relative bg-black overflow-none">
      <div className="relative z-10 h-full w-full max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 pt-40">

        {/* LEFT CONTENT */}
        <div className="flex flex-col justify-center h-full text-center lg:text-left relative">
          <div className="w-full lg:pr-24 mx-auto max-w-4xl">

            {/* Heading */}
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              Hello I'm
              <br />
              <span className="font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
                Rahul Kaushik
              </span>
            </motion.h1>

            {/* Typing Animation */}
            <motion.div
              className="mt-4 mb-3 text-2xl md:text-3xl lg:text-4xl font-semibold text-white tracking-wide whitespace-nowrap min-h-[1.6em]"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              And I'm a{" "}
              <span className="text-blue-500">
                {roles[index].substring(0, subIndex)}
              </span>

              <span
                className="inline-block w-0.5 ml-1 bg-white animate-pulse"
                style={{ height: "1em" }}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              className="mt-6 text-base sm:text-lg md:text-xl text-gray-300 max-w-2xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.4 }}
            >
              I'm an extremely motivated and hardworking individual with a passion for cybersecurity.
              I possess strong technical and analytical skills essential for performing penetration testing
              and vulnerability assessments.
            </motion.p>

            {/* Resume Button */}
            <motion.div
              className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
             <a
  href={`${import.meta.env.BASE_URL}Resume.pdf`}
  download
  className="px-6 py-3 rounded-full text-lg font-semibold bg-blue-800"
>
  My Resume
</a>

            </motion.div>

            {/* Social Icons */}
            <div className="mt-10 flex gap-5 text-2xl md:text-3xl justify-center lg:justify-start">
              {social.map(({ name, Icon, href }) => (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variants={glowVariants}
                  initial="initial"
                  whileHover="hover"
                  whileTap="tap"
                  className="w-10 h-10 flex items-center justify-center"
                >
                  <Icon className="w-full h-full text-white" />
                </motion.a>
              ))}
            </div>

          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="relative hidden lg:block">
          <motion.img
            src={avator}
            alt="Rahul Kaushik"
            className="absolute top-50 -translate-y-1/2 object-contain select-none pointer-events-none"
            style={{
              right: "-20px",
              width: "min(45vw , 780px)",
              maxHeight: "100vh",
            }}
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          />
        </div>

      </div>
    </section>
  );
}
