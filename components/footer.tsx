"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const containerRef = useRef<HTMLDivElement>(null);
  const columnsRef = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return; // ✅ null check

    const ctx = gsap.context(() => {
      // Section parallax fade-in
      gsap.from(container, {
        opacity: 0,
        y: 100,
        duration: 1.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          end: "top 40%",
          scrub: 1,
        },
      });

      // Column stagger animation
      columnsRef.current.forEach((col, i) => {
        if (!col) return;
        gsap.from(col, {
          opacity: 0,
          y: 50,
          duration: 1,
          delay: i * 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: container,
            start: "top 80%",
          },
        });
      });

      // Link hover glow
      const links = container.querySelectorAll("a");
      links.forEach((link) => {
        const glow = gsap.utils.random(0.25, 0.5);

        link.addEventListener("mouseenter", () => {
          gsap.to(link, {
            color: "#ff7140",
            x: 6,
            textShadow: `0 0 10px rgba(255,100,0,${glow})`,
            duration: 0.4,
            ease: "power2.out",
          });
        });

        link.addEventListener("mouseleave", () => {
          gsap.to(link, {
            color: "",
            x: 0,
            textShadow: "none",
            duration: 0.4,
            ease: "power2.inOut",
          });
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={containerRef}
      className="relative overflow-hidden bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] text-white py-20 px-6"
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom,_rgba(255,100,0,0.1),_transparent_70%)] bg-[length:200%_200%] animate-[bgFlow_12s_ease-in-out_infinite] -z-10" />

      <div className="max-w-6xl mx-auto relative">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {[
            {
              title: "Meet & Meat",
              content: (
                <p className="text-sm opacity-80 leading-relaxed">
                  Premium quality meats for discerning customers.
                </p>
              ),
            },
            {
              title: "Products",
              content: (
                <ul className="space-y-2 text-sm opacity-80">
                  {["Beef", "Pork", "Lamb"].map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:opacity-100 transition-all">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Company",
              content: (
                <ul className="space-y-2 text-sm opacity-80">
                  {["About", "Contact", "Careers"].map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:opacity-100 transition-all">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              ),
            },
            {
              title: "Follow",
              content: (
                <ul className="space-y-2 text-sm opacity-80">
                  {["Instagram", "Facebook", "Twitter"].map((item) => (
                    <li key={item}>
                      <a href="#" className="hover:opacity-100 transition-all">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              ),
            },
          ].map((col, i) => (
            <div
              key={i}
              ref={(el) => {
                columnsRef.current[i] = el; // ✅ Correct, no type error
              }}
              className="relative group"
            >
              <h4 className="font-semibold mb-4 text-lg tracking-wide relative after:content-[''] after:absolute after:bottom-[-6px] after:left-0 after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-orange-500 after:to-transparent group-hover:after:w-16 after:transition-all after:duration-500">
                {col.title}
              </h4>
              {col.content}
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm opacity-70">
          <p>&copy; 2025 Meet & Meat. All rights reserved.</p>
        </div>
      </div>

      <style global jsx>{`
        @keyframes bgFlow {
          0% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 100% 100%;
          }
          100% {
            background-position: 0% 0%;
          }
        }
      `}</style>
    </footer>
  );
}
