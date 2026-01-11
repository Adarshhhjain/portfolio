"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    // Check initial scroll position
    toggleVisibility();

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  useEffect(() => {
    // Load theme from localStorage
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);
    
    // Apply theme class to document
    if (initialTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    
    // Toggle theme class on document
    if (newTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Footer / Contact Section */}
      <motion.footer
        id="contact"
        className="py-32 px-4 bg-[var(--background)] relative overflow-hidden transition-colors duration-300"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <motion.div
            className="absolute w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"
            animate={{
              x: ["20%", "60%", "20%"],
              y: ["20%", "40%", "20%"],
              opacity: [0.03, 0.02, 0.03],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          <motion.div
            className="absolute w-80 h-80 bg-indigo-500/4 rounded-full blur-3xl"
            animate={{
              x: ["70%", "30%", "70%"],
              y: ["50%", "30%", "50%"],
              opacity: [0.02, 0.03, 0.02],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 11,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 2,
            }}
          />
          <motion.div
            className="absolute w-72 h-72 bg-pink-500/4 rounded-full blur-3xl"
            animate={{
              x: ["50%", "20%", "50%"],
              y: ["70%", "50%", "70%"],
              opacity: [0.02, 0.03, 0.02],
              scale: [1, 1.15, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 4,
            }}
          />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          {/* Top Badge */}
          <div className="inline-block px-4 py-1.5 mb-6 bg-[var(--card-bg)]/50 border border-[var(--border-gray)]/50 rounded-full transition-colors duration-300">
            <span className="text-sm text-[var(--muted-text)] font-medium transition-colors duration-300">Contact</span>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-[var(--foreground)] transition-colors duration-300">
            Let's Connect
          </h2>
          
          {/* Supporting Text */}
          <p className="text-lg md:text-xl text-[var(--muted-text)] max-w-2xl mx-auto mb-12 leading-relaxed transition-colors duration-300">
            Have a project in mind, a role to discuss, or just want to connect?
            I'm always open to professional conversations and collaborations.
          </p>
          
          {/* Floating Action Bar */}
          <motion.div
            className="inline-flex items-center gap-0 px-5 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-full mb-8 shadow-xl"
            animate={{
              y: [0, -4, 0],
            }}
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {/* GitHub */}
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="GitHub"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
              </svg>
            </motion.a>
            
            {/* Divider */}
            <div className="w-px h-5 bg-[var(--border-color)] mx-1 transition-colors duration-300"></div>
            
            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/adarsh-jain-230698233?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="LinkedIn"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </motion.a>
            
            {/* Divider */}
            <div className="w-px h-5 bg-[var(--border-color)] mx-1 transition-colors duration-300"></div>
            
            {/* Email */}
            <motion.a
              href="mailto:adarshjain978@gmail.com"
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="Email"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </motion.a>
            
            {/* Divider */}
            <div className="w-px h-5 bg-[var(--border-color)] mx-1 transition-colors duration-300"></div>
            
            {/* Phone */}
            <motion.a
              href="tel:+917024324880"
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="Phone"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </motion.a>
            
            {/* Divider */}
            <div className="w-px h-5 bg-[var(--border-color)] mx-1 transition-colors duration-300"></div>
            
            {/* Resume Download */}
            <motion.a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="Download Resume"
              title="Download Resume"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </motion.a>
            
            {/* Divider */}
            <div className="w-px h-5 bg-[var(--border-color)] mx-1 transition-colors duration-300"></div>
            
            {/* Theme Toggle */}
            <motion.button
              onClick={toggleTheme}
              className="w-9 h-9 flex items-center justify-center text-[var(--muted-text)] rounded-full relative group transition-colors duration-300"
              aria-label="Toggle theme"
              role="button"
              whileHover={{
                scale: 1.15,
              }}
              whileTap={{
                scale: 0.95,
              }}
              transition={{ duration: 0.1 }}
            >
              <div className="absolute inset-0 rounded-full bg-[var(--border-color)] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-300"></div>
              {theme === "dark" ? (
                // Sun icon (click to switch to light)
                <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                // Moon icon (click to switch to dark)
                <svg className="w-5 h-5 relative z-10 group-hover:text-[var(--foreground)] transition-colors duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </motion.button>
          </motion.div>
          
          {/* CTA Text Link */}
          <div className="mt-8">
            <a
              href="mailto:adarshjain978@gmail.com"
              className="inline-flex items-center gap-2 text-base text-[var(--muted-text)] hover:text-[var(--foreground)] transition-colors duration-300 group"
            >
              <span>Start a Conversation</span>
              <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </a>
          </div>
        </div>
      </motion.footer>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 flex items-center justify-center bg-[var(--card-bg)]/50 backdrop-blur-md border border-[var(--border-color)] rounded-full text-[var(--muted-text)] hover:text-[var(--foreground)] shadow-xl hover:shadow-2xl transition-all duration-300"
        aria-label="Scroll to top"
        role="button"
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
          y: isVisible ? 0 : 20,
          pointerEvents: isVisible ? "auto" : "none",
        }}
        whileHover={{
          scale: 1.1,
        }}
        whileTap={{
          scale: 0.95,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </motion.button>
    </>
  );
}
