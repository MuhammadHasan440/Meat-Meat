"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    number: "01",
    title: "Premium Selection",
    description: "Handpicked cuts from the finest farms across the region",
  },
  {
    number: "02",
    title: "Expert Craftsmanship",
    description: "Skilled butchers with decades of experience",
  },
  {
    number: "03",
    title: "Sustainable Sourcing",
    description: "Committed to ethical and sustainable practices",
  },
]

export default function Features() {
  const containerRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // Background gradient motion on scroll
      gsap.to(".features-bg", {
        backgroundPosition: "0% 100%",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      })

      // Feature card entrance
      itemsRef.current.forEach((item, index) => {
        if (!item) return

        const numberEl = item.querySelector("[data-number]")

        gsap.from(item, {
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            end: "top 60%",
            scrub: 1,
          },
          opacity: 0,
          y: 80,
          scale: 0.95,
          duration: 1,
          delay: index * 0.15,
          ease: "power3.out",
        })

        // Number counter glow effect
        if (numberEl) {
          ScrollTrigger.create({
            trigger: item,
            once: true,
            onEnter: () => {
              gsap.fromTo(
                numberEl,
                { textContent: 0 },
                {
                  textContent: parseInt(numberEl.textContent || "0"),
                  duration: 1.2,
                  ease: "power1.out",
                  snap: { textContent: 1 },
                  onUpdate: function () {
                    const value = Math.round(parseFloat((this.targets()[0] as HTMLElement).textContent || "0"))
                    ;(this.targets()[0] as HTMLElement).textContent = value.toString().padStart(2, "0")
                  },
                }
              )
              gsap.fromTo(
                numberEl,
                { opacity: 0.6, filter: "blur(4px)" },
                { opacity: 1, filter: "blur(0px)", duration: 1.5, ease: "power2.out" }
              )
            },
          })
        }

        // Hover animations — magnetic float + glow
        item.addEventListener("mouseenter", () => {
          gsap.to(item, {
            y: -15,
            scale: 1.05,
            boxShadow: "0 0 40px rgba(255,100,0,0.25)",
            duration: 0.5,
            ease: "power3.out",
          })
        })

        item.addEventListener("mouseleave", () => {
          gsap.to(item, {
            y: 0,
            scale: 1,
            boxShadow: "0 0 0 rgba(0,0,0,0)",
            duration: 0.5,
            ease: "power3.inOut",
          })
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="relative py-32 px-6 overflow-hidden bg-[#0a0a0a] text-white">
      {/* Animated gradient background */}
      <div className="features-bg absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(255,100,0,0.15),_transparent_70%),radial-gradient(circle_at_bottom_right,_rgba(255,50,0,0.1),_transparent_70%)] bg-[length:200%_200%] transition-all duration-1000 -z-10" />

      <div ref={containerRef} className="max-w-7xl mx-auto text-center">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-20 tracking-tight">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                itemsRef.current[index] = el
              }}
              className="relative group bg-black/40 rounded-2xl p-10 backdrop-blur-md border border-white/10 transition-all duration-500 cursor-pointer"
            >
              <div
                data-number
                className="text-6xl font-extrabold text-orange-500 drop-shadow-[0_0_15px_rgba(255,100,0,0.4)] mb-6 transition-all duration-500"
              >
                {feature.number}
              </div>

              <h3 className="text-2xl font-semibold mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed max-w-xs mx-auto">{feature.description}</p>

              {/* Animated Shine Line */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/60 to-transparent opacity-0 group-hover:opacity-100 animate-shimmer" />
            </div>
          ))}
        </div>
      </div>

      {/* Shine animation keyframes */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: 200px 0;
          }
        }
        .animate-shimmer {
          background-size: 400px 100%;
          animation: shimmer 3s linear infinite;
        }
      `}</style>
    </section>
  )
}
