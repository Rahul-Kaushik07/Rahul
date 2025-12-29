import React, { useRef, useEffect, useState } from "react";
import ParticleBackground from "../components/ParticlesBackground";
import bgVideo from "../assets/parrot-bg.mp4";
import emailjs from "@emailjs/browser";

const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

export default function Contact() {
  const videoRef = useRef(null);

  const [formData, setFormData] = useState({
    Name: "",
    Email: "",
    Idea: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  // Handle form changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validate form
  const validateForm = () => {
    const required = ["Name", "Email", "Idea"];
    const newErrors = {};

    required.forEach(
      (f) => !formData[f].trim() && (newErrors[f] = "This field is required")
    );

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("sending");

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.Name,
          email: formData.Email,
          idea: formData.Idea,
        },
        PUBLIC_KEY
      );

      setStatus("success");
      setFormData({
        Name: "",
        Email: "",
        Idea: "",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);
      setStatus("error");
    }
  };

  // Ensure video autoplay
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        console.log("Autoplay retry...", err);
      }
    };
    playVideo();
  }, []);

  return (
    <section
  id="Contact"
  className="w-full min-h-screen relative bg-black overflow-hidden text-white flex flex-col md:flex-row items-start justify-start gap-10 py-20 px-6 md:px-20"
>
    
      {/* Background Video */}
      <video
        ref={videoRef}
        src={bgVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />

      {/* Particle Background */}
      <ParticleBackground />

      {/* Contact Form */}
      <div className="relative z-10 w-full max-w-lg p-6 bg-black/60 backdrop-blur-md rounded-xl shadow-lg">
        <h2 className="text-3xl font-bold mb-6 text-white text-center">
          Let's Work Together
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {/* Name */}
          <input
  type="text"
  name="Name"
  placeholder="Your Name"
  value={formData.Name}
  onChange={handleChange}
  className={`p-3 rounded bg-gray-800 border ${
    errors.Name ? "border-red-500" : "border-gray-600"
  } text-white focus:outline-none focus:border-blue-500`}
/>

          {errors.Name && <p className="text-red-400 text-xs">{errors.Name}</p>}

          {/* Email */}
          <input
  type="email"
  name="Email"
  placeholder="Your Email"
  value={formData.Email}
  onChange={handleChange}
  className={`p-3 rounded bg-gray-800 border ${
    errors.Email ? "border-red-500" : "border-gray-600"
  } text-white focus:outline-none focus:border-blue-500`}
/>

          {errors.Email && <p className="text-red-400 text-xs">{errors.Email}</p>}

          {/* Idea */}
         <textarea
  name="Idea"
  placeholder="Explain Your Idea"
  value={formData.Idea}
  onChange={handleChange}
  className={`p-3 rounded bg-gray-800 border ${
    errors.Idea ? "border-red-500" : "border-gray-600"
  } text-white focus:outline-none focus:border-blue-500`}
  rows={5}
/>

          {errors.Idea && <p className="text-red-500 text-xs">{errors.Idea}</p>}

          {/* Button */}
          <button
            type="submit"
            className="bg-red-600 hover:bg-blue-700 transition p-3 rounded text-white font-semibold"
          >
            {status === "sending"
              ? "Sending..."
              : status === "success"
              ? "Sent ✔"
              : "Send"}
          </button>
        </form>
      </div>
    </section>
    
  );
}
