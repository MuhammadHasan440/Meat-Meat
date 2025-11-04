"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const galleryItems = [
  { image: "/butcher-shop-interior.jpg", title: "Craftsmanship" },
  { image: "/premium-meat-display.jpg", title: "Quality" },
  { image: "/butcher-cutting-meat.jpg", title: "Expertise" },
]

export default function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null)
  const itemsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!containerRef.current) return

    // Create context FIRST ✅
    const ctx = gsap.context(() => {
      itemsRef.current.forEach((item, index) => {
        if (!item) return
        const img = item.querySelector("img")
        const overlay = item.querySelector(".gradient-overlay")

        // 🎥 Parallax scroll depth
        gsap.to(img, {
          yPercent: 18,
          scale: 1.1,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.3,
          },
        })

        // ✨ Scroll reveal animation
        gsap.fromTo(
          item,
          {
            opacity: 0,
            y: 100,
            rotateX: index % 2 === 0 ? -10 : 10,
            transformOrigin: "center center",
          },
          {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.3,
            ease: "power3.out",
            delay: index * 0.15,
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
            },
          }
        )

        // 🧲 3D Hover Animation
        const qx = gsap.quickTo(item, "rotationX", { duration: 0.4, ease: "power2.out" })
        const qy = gsap.quickTo(item, "rotationY", { duration: 0.4, ease: "power2.out" })

        const onMouseMove = (e: MouseEvent) => {
          const rect = item.getBoundingClientRect()
          const x = e.clientX - rect.left
          const y = e.clientY - rect.top
          const rotateY = ((x / rect.width) - 0.5) * 12
          const rotateX = ((y / rect.height) - 0.5) * -12
          qx(rotateX)
          qy(rotateY)
        }

        const onMouseLeave = () => {
          qx(0)
          qy(0)
          gsap.to(img, { scale: 1.1, duration: 0.6 })
          gsap.to(overlay, { opacity: 0.6, duration: 0.4 })
        }

        const onMouseEnter = () => {
          gsap.to(img, {
            scale: 1.25,
            duration: 0.6,
            ease: "power3.out",
          })
          gsap.to(overlay, {
            opacity: 0.85,
            background:
              "linear-gradient(to top, rgba(255, 90, 0, 0.5), rgba(0,0,0,0.2))",
            duration: 0.5,
          })
        }

        // ✅ Add event listeners safely
        item.addEventListener("mousemove", onMouseMove)
        item.addEventListener("mouseleave", onMouseLeave)
        item.addEventListener("mouseenter", onMouseEnter)

        // ✅ Cleanup properly
        ctx.add(() => {
          item.removeEventListener("mousemove", onMouseMove)
          item.removeEventListener("mouseleave", onMouseLeave)
          item.removeEventListener("mouseenter", onMouseEnter)
        })
      })
    }, containerRef)

    // ✅ Revert all animations on unmount
    return () => ctx.revert()
  }, [])

  return (
    <section id="gallery" className="relative py-32 px-6 bg-[#0b0b0b] overflow-hidden">
      {/* ✨ Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,80,0,0.1)_0%,_transparent_70%)] animate-[pulseLight_8s_ease-in-out_infinite] blur-[160px] -z-10"></div>

      <div ref={containerRef} className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-20 text-center text-white tracking-tight">
          Our Story
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              
              className="group relative overflow-hidden rounded-3xl aspect-square shadow-2xl bg-black/50 backdrop-blur-md cursor-pointer transform-gpu"
            >
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover scale-110 transition-transform duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <div className="gradient-overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-8 opacity-60 transition-all duration-500">
                <h3 className="text-3xl font-bold text-white tracking-wide drop-shadow-lg">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 🔥 Subtle glowing orb */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[90vw] h-[90vw] bg-red-600/10 blur-[180px] -z-10 rounded-full"></div>

      <style global jsx>{`
        @keyframes pulseLight {
          0% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  )
}
