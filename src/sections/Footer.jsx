import { motion, useAnimation } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

// Social Links
const social = [
  { 
    name: "LinkedIn",
    Icon: FaLinkedin,
    href: "https://www.linkedin.com",
  },
  { 
    name: "GitHub",
    Icon: FaGithub,
    href: "https://github.com",
  },
];

// Text Animation
const growText = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 1, ease: "easeOut" },
  },
};

// Glow Variants (Instant Off)
const glowVariants = {
  initial: { 
    scale: 1, 
    y: 0, 
    filter: "drop-shadow(0 0 0px rgba(0,0,0,0))" 
  },

  hover: {
    scale: 1.2,
    y: -3,
    filter:
      "drop-shadow(0 0 10px rgba(0,180,255,0.7)) drop-shadow(0 0 20px rgba(16,185,129,0.7))",
    transition: { type: "spring", stiffness: 300, damping: 15 },
  },

  unhover: {
    scale: 1,
    y: 0,
    filter: "drop-shadow(0 0 0px rgba(0,0,0,0))",
    transition: { duration: 0.12 },
  },
};

export default function Footer() {
  const controls = useAnimation();

  return (
    <footer className="bg-black pt-4 pb-8"> 
      
      {/* Full Width Line */}
      <div className="w-full h-[3px] bg-gradient-to-r from-[#00eaff] via-cyan-300 to-emerald-400" />

      <motion.div
        className="px-4 flex flex-col items-center text-center space-y-4 mt-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {/* Social Icons */}
        <div className="flex gap-5 text-2xl md:text-3xl mt-1">
          {social.map(({ name, Icon, href }) => (
            <motion.a
              key={name}
              href={href}
              aria-label={name}
              target="_blank"
              rel="noopener noreferrer"
              variants={glowVariants}
              initial="initial"
              whileHover="hover"
              whileTap="tap"
              onHoverEnd={() => controls.start("unhover")}
              animate={controls}
              className="text-gray-300 inline-flex items-center justify-center"
            >
              <Icon className="w-8 h-8 md:w-10 md:h-10" />
            </motion.a>
          ))}
        </div>

        {/* Bottom Line Text */}
        <p className="text-[#00eaff] italic mt-2">
          Fact: I'm a human, Nice try diddy!😆💀
        </p>

        <p className="text-xs text-gray-400">
          ©{new Date().getFullYear()} Rahul Kaushik. All rights reserved.
        </p>
      </motion.div>
    </footer>
  );
}
