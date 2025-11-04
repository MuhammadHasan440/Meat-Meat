"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navItemsRef = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    if (!headerRef.current) return;

    const ctx = gsap.context(() => {
      //  Initial Header Reveal
      gsap.from(headerRef.current, {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: "power4.out",
      });

      //  Logo Entrance
      gsap.from(logoRef.current, {
        opacity: 0,
        scale: 0.8,
        delay: 0.3,
        duration: 0.8,
        ease: "back.out(1.8)",
      });

      //  Stagger Navigation Links
      gsap.from(navItemsRef.current, {
        opacity: 0,
        y: -10,
        stagger: 0.12,
        delay: 0.6,
        duration: 0.8,
        ease: "power2.out",
      });

      //  Scroll-based Header Style Change
      ScrollTrigger.create({
        start: "top top",
        end: 99999,
        onUpdate: (self) => {
          const sticky = self.progress > 0.05;
          gsap.to(headerRef.current, {
            backgroundColor: sticky ? "rgba(0,0,0,0.85)" : "transparent",
            backdropFilter: sticky ? "blur(10px)" : "none",
            borderBottom: sticky
              ? "1px solid rgba(255,140,0,0.25)"
              : "1px solid transparent",
            boxShadow: sticky
              ? "0 6px 25px rgba(255,100,0,0.15)"
              : "0 0 0 rgba(0,0,0,0)",
            padding: sticky ? "0.6rem 0" : "1.2rem 0",
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });
        },
      });

      //  Add Hover Glow & Underline Animation
      navItemsRef.current.forEach((item) => {
        if (!item) return;

        const underline = document.createElement("span");
        underline.className =
          "absolute bottom-[-3px] left-0 w-0 h-[2px] bg-gradient-to-r from-orange-400 to-red-600 rounded-full";
        item.style.position = "relative";
        item.appendChild(underline);

        item.addEventListener("mouseenter", () => {
          gsap.to(item, {
            color: "#FFA533",
            textShadow: "0 0 10px rgba(255,150,50,0.8)",
            duration: 0.25,
          });
          gsap.to(underline, { width: "100%", duration: 0.3, ease: "power2.out" });
        });

        item.addEventListener("mouseleave", () => {
          gsap.to(item, {
            color: "white",
            textShadow: "none",
            duration: 0.3,
          });
          gsap.to(underline, { width: "0%", duration: 0.3, ease: "power2.in" });
        });
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 w-full z-50 transition-all duration-500"
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between text-white">
        {/*  Logo */}
        <Link
          ref={logoRef}
          href="/"
          className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_25px_rgba(255,120,0,0.4)]"
        >
          Meet<span className="text-white">&</span>Meat
        </Link>

        {/*  Desktop  */}
        <div className="hidden md:flex items-center space-x-10 text-sm font-semibold">
          {["Products", "Gallery", "About"].map((item, i) => (
            <Link
              key={i}
              href={`#${item.toLowerCase()}`}
              ref={(el: HTMLAnchorElement | null) => {
  if (el) navItemsRef.current[i] = el;
}}

              className="relative tracking-wide transition-colors duration-300"
            >
              {item}
            </Link>
          ))}
          <button className="ml-4 px-5 py-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-full font-semibold text-sm shadow-[0_0_15px_rgba(255,80,0,0.4)] hover:scale-110 transition-transform duration-300">
            Book a Table
          </button>
        </div>

        {/* Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-orange-400 hover:scale-110 transition-transform"
          aria-label="Toggle menu"
        >
          {isOpen ? (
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </nav>

      {/*  Mobile */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-700 ${
          isOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } bg-black/90 border-t border-orange-700/30 shadow-inner backdrop-blur-md`}
      >
        <div className="px-6 py-6 space-y-5 text-white text-base font-medium">
          {["Products", "Gallery", "About"].map((item) => (
            <Link
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setIsOpen(false)}
              className="block hover:text-orange-400 transition-colors"
            >
              {item}
            </Link>
          ))}
          <button className="w-full px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-semibold shadow-lg hover:scale-[1.05] transition-transform duration-300">
            Book a Table
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%,
          100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        .animate-gradient-x {
          background-size: 200% auto;
          animation: gradient-x 7s ease infinite;
        }
      `}</style>
    </header>
  );
}
