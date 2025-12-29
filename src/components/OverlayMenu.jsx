import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

export default function OverlayMenu({ open, setOpen }) {
  if (typeof window === "undefined") return null; // SSR safe

  const isMobile = window.innerWidth < 1024;

  const menuItems = [
    "Home",
    "Skill",
    "Projects",
    "Journey",
    "Contact",
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* MOBILE CLOSE BUTTON */}
          {isMobile && (
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-white text-4xl"
            >
              <FiX />
            </button>
          )}

          {/* MENU ITEMS */}
          <motion.ul
            initial={{ scale: isMobile ? 1 : 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="space-y-6 text-center"
          >
            {menuItems.map((item, index) => (
              <motion.li
                key={item}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.1 + index * 0.07 }}
              >
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-4xl font-semibold text-white hover:text-cyan-400 transition-all"
                >
                  {item}
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
