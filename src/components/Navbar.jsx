import { useState, useEffect, useRef } from "react";
import OverlayMenu from "./OverlayMenu";
import Logo from "../assets/Logo.png";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const [forceVisible, setForceVisible] = useState(false);

  const lastScrollY = useRef(0);
  const timerID = useRef(null);

  // IntersectionObserver for #home section
  useEffect(() => {
    const homeSection = document.querySelector("#home");
    if (!homeSection) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setForceVisible(true);
          setVisible(true);
        } else {
          setForceVisible(false);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(homeSection);
    return () => observer.unobserve(homeSection);
  }, []);

  // Scroll hide/show logic
  useEffect(() => {
    const handleScroll = () => {
      if (forceVisible) {
        setVisible(true);
        return;
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY.current) {
        // Scrolling down
        setVisible(false);
      } else {
        // Scrolling up
        setVisible(true);
      }

      // Auto-hide after 3s
      if (timerID.current) clearTimeout(timerID.current);
      timerID.current = setTimeout(() => setVisible(false), 3000);

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerID.current) clearTimeout(timerID.current);
    };
  }, [forceVisible]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full flex items-center justify-between
        px-6 py-4 z-50 bg-black/30 backdrop-blur-lg
        transition-transform duration-300 ${
          visible ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        {/* LOGO */}
        <div className="flex items-center space-x-2">
          <img src={Logo} alt="logo" className="w-8 h-8" />
          <div className="text-2xl font-bold text-[#00eaff] hidden sm:block">
            Rahul
          </div>
        </div>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex space-x-8 text-[#00eaff] text-lg font-medium">
          <a href="#Home" className="hover:text-white">Home</a>
          <a href="#experience" className="hover:text-white">Journey</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#Expertise" className="hover:text-white">Expertise</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setMenuOpen(true)}
          className="md:hidden text-white text-3xl focus:outline-none"
        >
          ☰
        </button>
      </nav>

      {/* Overlay Menu */}
      <OverlayMenu open={menuOpen} setOpen={setMenuOpen} />
    </>
  );
}
