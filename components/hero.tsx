"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);

  const [sparks, setSparks] = useState<
    { top: string; left: string; delay: string; duration: string; scale: number }[]
  >([]);

  //  Generate sparks
  useEffect(() => {
    const generated = Array.from({ length: 25 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 3}s`,
      duration: `${2 + Math.random() * 4}s`,
      scale: 0.5 + Math.random() * 1.5,
    }));
    setSparks(generated);
  }, []);

  //  Animations
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 });

      tl.from([bgVideoRef.current, overlayRef.current], {
        scale: 1.1,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out",
      })
        .from(
          titleRef.current,
          {
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out",
          },
          "-=1"
        )
        .from(
          descRef.current,
          {
            y: 40,
            opacity: 0,
            duration: 0.9,
            ease: "power2.out",
          },
          "-=0.6"
        )
        .from(
          buttonRef.current,
          {
            scale: 0.8,
            opacity: 0,
            duration: 0.8,
            ease: "back.out(1.8)",
          },
          "-=0.4"
        );

      gsap.to(buttonRef.current, {
        y: -6,
        repeat: -1,
        yoyo: true,
        duration: 2.2,
        ease: "sine.inOut",
      });

      gsap.to(bgVideoRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
        y: 150,
        scale: 1.15,
      });

      gsap.to(overlayRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.2,
        },
        opacity: 0.4,
      });

      gsap.to(titleRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 10%",
          end: "bottom top",
          scrub: 1.1,
        },
        y: -80,
        opacity: 3,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

useEffect(() => {
  if (!bgVideoRef.current || !fgVideoRef.current) return;

  const bgVid = bgVideoRef.current;
  const fgVid = fgVideoRef.current;

  const safePlay = (video: HTMLVideoElement) => {
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
      
        if (err.name !== "AbortError" && err.name !== "NotAllowedError") {
          console.warn("Video play error:", err);
        }
      });
    }
  };

  const safePause = (video: HTMLVideoElement) => {
    if (!video.paused) video.pause();
  };

  ScrollTrigger.create({
    trigger: containerRef.current!,
    start: "top bottom",
    end: "bottom top",
    onEnter: () => {
      safePlay(bgVid);
      safePlay(fgVid);
    },
    onLeave: () => {
      safePause(bgVid);
      safePause(fgVid);
    },
    onEnterBack: () => {
      safePlay(bgVid);
      safePlay(fgVid);
    },
    onLeaveBack: () => {
      safePause(bgVid);
      safePause(fgVid);
    },
  });
}, []);

  //  Mouse parallax tilt
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current || !titleRef.current || !fgVideoRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 20;
      const y = (e.clientY / innerHeight - 0.5) * 20;

      gsap.to(titleRef.current, { x: x / 2, y: y / 2, duration: 0.5, ease: "power2.out" });
      gsap.to(fgVideoRef.current, { x, y, duration: 0.5, ease: "power2.out" });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white"
    >
      {/*  Background Video */}
      <video
        ref={bgVideoRef}
        src="/cover.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover brightness-[0.9] contrast-[1.15]"
      />

      {/*  Foreground Smoke Video */}
      <video
        ref={fgVideoRef}
        src="/videos/smoke-overlay.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-lighten"
      />

      {/*  Overlay Gradient */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/70 to-orange-900/20 mix-blend-overlay"
      />

      {/*  Floating Sparks */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {sparks.map((spark, i) => (
          <div
            key={i}
            className="absolute bg-orange-400 rounded-full blur-[3px]"
            style={{
              width: `${spark.scale * 5}px`,
              height: `${spark.scale * 5}px`,
              top: spark.top,
              left: spark.left,
              opacity: 0.7,
              animation: `floatSpark ${spark.duration} ease-in-out infinite`,
              animationDelay: spark.delay,
            }}
          />
        ))}
      </div>

      {/*  Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <h1
          ref={titleRef}
          className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 animate-gradient-x drop-shadow-[0_0_25px_rgba(255,120,0,0.4)]"
        >
          Flame & Flavor
        </h1>

        <p
          ref={descRef}
          className="text-lg md:text-xl text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Experience the artistry of grilling with hand-selected, perfectly aged meats —
          flame-kissed and bursting with flavor.
        </p>

        <button
          ref={buttonRef}
          className="px-12 py-4 rounded-full font-semibold text-lg bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-[0_0_20px_rgba(255,80,0,0.4)] hover:scale-110 transition-transform duration-300 relative overflow-hidden group"
        >
          <span className="relative z-10">Explore Our Cuts</span>
          <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 group-hover:opacity-100 translate-x-[-100%] group-hover:translate-x-[100%] transition-all duration-700" />
        </button>
      </div>

      <style jsx>{`
        @keyframes floatSpark {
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
          animation: gradient-x 7s ease infinite;
        }
      `}</style>
    </section>
  );
}
