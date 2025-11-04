"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [particles, setParticles] = useState<
    { top: string; left: string; delay: string; duration: string }[]
  >([]);

  // 🌟 Generate floating light particles
  useEffect(() => {
    const generated = Array.from({ length: 18 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 2}s`,
      duration: `${3 + Math.random() * 3}s`,
    }));
    setParticles(generated);
  }, []);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 🌈 Parallax gradient background
      gsap.to(bgRef.current, {
        yPercent: -20,
        scale: 1.05,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });

      // 💡 Subtle glow fade on scroll
      gsap.to(glowRef.current, {
        opacity: 0.4,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
          end: "bottom top",
          scrub: true,
        },
      });

      // 🎬 CTA entrance animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 45%",
          scrub: 1,
        },
      });

      tl.from(titleRef.current, {
        opacity: 0,
        y: 80,
        scale: 0.95,
        duration: 1.2,
        ease: "power4.out",
      })
        .from(
          descRef.current,
          {
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power3.out",
          },
          "-=0.7"
        )
        .from(
          buttonsRef.current?.children || [],
          {
            opacity: 0,
            y: 25,
            duration: 0.6,
            stagger: 0.2,
            ease: "back.out(1.7)",
          },
          "-=0.4"
        );

      // ✨ Button hover bounce
      const buttons = buttonsRef.current?.querySelectorAll("button");
      buttons?.forEach((btn) => {
        btn.addEventListener("mouseenter", () => {
          gsap.to(btn, { y: -5, scale: 1.05, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, { y: 0, scale: 1, duration: 0.3, ease: "power2.inOut" });
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // 🖱️ Mouse parallax drift
  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (!bgRef.current || !glowRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;
      gsap.to(bgRef.current, { x: x / 2, y: y / 2, duration: 1, ease: "sine.out" });
      gsap.to(glowRef.current, { x, y, duration: 1, ease: "sine.out" });
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden bg-black text-white">
      {/* 🌌 Animated background gradient */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-gradient-to-tr from-orange-600/30 via-red-500/20 to-yellow-400/20 blur-3xl opacity-60"
      />
      {/* ✨ Glow highlight */}
      <div
        ref={glowRef}
        className="absolute inset-0 bg-gradient-to-t from-orange-700/20 via-transparent to-transparent blur-[100px] opacity-70"
      />

      {/* 🌠 Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute w-[8px] h-[8px] bg-orange-400 rounded-full opacity-60 blur-[3px]"
            style={{
              top: p.top,
              left: p.left,
              animation: `floatParticle ${p.duration} ease-in-out infinite`,
              animationDelay: p.delay,
            }}
          />
        ))}
      </div>

      {/* 🧠 CTA content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 bg-clip-text text-transparent animate-gradient-x drop-shadow-[0_0_25px_rgba(255,120,0,0.4)]"
        >
          Ready to Experience Excellence?
        </h2>

        <p
          ref={descRef}
          className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed"
        >
          Visit our shop or order online for premium meats delivered fresh to your door —
          every cut, every time, perfected for flavor and quality.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-5 justify-center">
          <button className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full font-semibold shadow-lg shadow-orange-600/30 hover:scale-105 transition-transform duration-300">
            Order Now
          </button>
          <button className="px-8 py-4 border border-orange-400/60 text-orange-300 rounded-full font-semibold hover:bg-orange-500/10 hover:shadow-md transition-all">
            Visit Us
          </button>
        </div>
      </div>

      {/* ✨ Animations */}
      <style jsx>{`
        @keyframes floatParticle {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translateY(-40px) scale(1.3);
            opacity: 1;
          }
          100% {
            transform: translateY(0) scale(1);
            opacity: 0.6;
          }
        }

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
          animation: gradient-x 8s ease infinite;
        }
      `}</style>
    </section>
  );
}
