import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const journeys = [
  {
    role: "Started Cybersecurity Journey",
    company: "Crew Security",
    duration: "2024",
    description:
      "Exploring the world of Cybersecurity since 2025, with a focus on network security, ethical hacking, and threat analysis.",
  },
  {
    role: "RED HAT LINUX JUNIOR ADMINISTRATOR",
    company: "Red Hat",
    duration: "2025",
    description: "Red Hat Linux certification focusing on system administration fundamentals with hands-on practical experience.",
  },
  {
    role: "CCNA CERTIFIED NETWORK ENGINEER",
    company: "Cisco",
    duration: "2025",
    description: "Entry-level certification in networking, covering routing, switching, and network fundamentals.",
  },
];

export default function Journey() {
  const lineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="journey" className="relative bg-black text-red-700 py-32">
      <h2 className="text-4xl sm:text-5xl font-semibold text-center mb-24">
         Professional Journey
      </h2>

      <div ref={lineRef} className="relative max-w-6xl mx-auto px-6">
        {/* MOBILE LINE */}
        <div className="absolute left-2 top-0 h-full w-[3px] bg-red-500/30 md:hidden">
          <motion.div
            className="absolute top-0 left-0 w-full bg-blue-600 origin-top"
            style={{ height: lineHeight }}
          />
        </div>

        {/* DESKTOP LINE */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full w-[3px] bg-red-500/20 hidden md:block">
          <motion.div
            className="absolute top-0 left-0 w-full bg-blue-600 origin-top"
            style={{ height: lineHeight }}
          />
        </div>

        <div className="flex flex-col gap-24">
          {journeys.map((exp, i) => {
            const isLeft = i % 2 === 0;
            const itemRef = useRef(null);

            const { scrollYProgress: itemProgress } = useScroll({
              target: itemRef,
              offset: ["center 85%", "center 45%"],
            });

            const opacity = useTransform(itemProgress, [0, 1], [0, 1]);
            const blur = useTransform(itemProgress, [0, 1], ["8px", "0px"]);
            const scale = useTransform(itemProgress, [0, 1], [0.95, 1]);

            return (
              <div key={i} ref={itemRef} className="relative flex">
                {/* MOBILE */}
                <motion.div
                  className="flex md:hidden gap-6 pl-6"
                  style={{ opacity, filter: blur, scale }}
                  whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                >
                  <div className="w-4 h-4 mt-2 rounded-full bg-blue-600 shadow-[0_0_0_6px_rgba(239,68,68,0.25)]" />

                  <div className="bg-gray-900/80 border border-blue-600/60 rounded-xl p-5">
                    <h3 className="font-semibold">{exp.role}</h3>
                    <p className="text-sm text-gray-400 mb-2">
                      {exp.company} | {exp.duration}
                    </p>
                    <p className="text-sm text-gray-300">{exp.description}</p>
                  </div>
                </motion.div>

                {/* DESKTOP */}
                <div className="hidden md:flex w-full min-h-[160px]">
                  {/* LEFT */}
                  <div className={`w-1/2 ${isLeft ? "flex justify-end pr-10" : ""}`}>
                    {isLeft && (
                      <motion.div
                        style={{ opacity, filter: blur, scale }}
                        className="bg-gray-900/80 border border-blue-700/60 rounded-xl p-5 max-w-md shadow-[0_0_20px_rgba(239,68,68,0.15)]"
                        whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      >
                        <h3 className="font-semibold">{exp.role}</h3>
                        <p className="text-sm text-gray-400 mb-2">
                          {exp.company} | {exp.duration}
                        </p>
                        <p className="text-sm text-gray-300">{exp.description}</p>
                      </motion.div>
                    )}
                  </div>

                  {/* DOT */}
                  <div className="w-[40px] flex justify-center">
                    <div className="w-4 h-4 mt-2 rounded-full bg-blue-600 shadow-[0_0_0_6px_rgba(239,68,68,0.25)]" />
                  </div>

                  {/* RIGHT */}
                  <div className={`w-1/2 ${!isLeft ? "flex justify-start pl-10" : ""}`}>
                    {!isLeft && (
                      <motion.div
                        style={{ opacity, filter: blur, scale }}
                        className="bg-gray-900/80 border border-blue-700/60 rounded-xl p-5 max-w-md shadow-[0_0_20px_rgba(239,68,68,0.15)]"
                        whileHover={{ scale: 1.05, rotateX: 5, rotateY: 5 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                      >
                        <h3 className="font-semibold">{exp.role}</h3>
                        <p className="text-sm text-gray-400 mb-2">
                          {exp.company} | {exp.duration}
                        </p>
                        <p className="text-sm text-gray-300">{exp.description}</p>
                      </motion.div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
