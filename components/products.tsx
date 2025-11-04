"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

const products = [
  { name: "Prime Beef", category: "Beef", video: "/beef.mp4" },
  { name: "Mutton", category: "Mutton", video: "/knife.mp4" },
  { name: "Lamb Selection", category: "Lamb", video: "/steak.mp4" },
  { name: "Specialty Cuts", category: "Premium", video: "/lamb.mp4" }
]

export default function Products() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const itemsRef = useRef<HTMLDivElement[]>([]) // ✅ Simpler, no union with null

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // 🎬 Scroll entrance animation
      gsap.from(itemsRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 100,
        scale: 0.9,
        rotationX: 10,
        transformOrigin: "center bottom",
        stagger: 0.15,
        duration: 1.4,
        ease: "power3.out",
      })

      // 🎞️ Each product card animations
      itemsRef.current.forEach((item) => {
        const video = item.querySelector("video") as HTMLVideoElement
        const overlay = item.querySelector(".overlay") as HTMLElement

        // 💨 Parallax scroll
        gsap.to(item, {
          yPercent: -5,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        })

        // 🎥 Subtle zoom (Ken Burns)
        gsap.to(video, {
          scale: 1.08,
          yPercent: 10,
          duration: 10,
          ease: "none",
          repeat: -1,
          yoyo: true,
        })

        // ✨ Hover 3D + glow
        item.addEventListener("mousemove", (e) => {
          const rect = item.getBoundingClientRect()
          const x = e.clientX - rect.left
          const y = e.clientY - rect.top
          const rotateY = ((x / rect.width) - 0.5) * 12
          const rotateX = ((y / rect.height) - 0.5) * -12
          gsap.to(item, {
            rotationY: rotateY,
            rotationX: rotateX,
            transformPerspective: 800,
            duration: 0.3,
            ease: "power2.out",
          })
        })

        item.addEventListener("mouseleave", () => {
          gsap.to(item, { rotationY: 0, rotationX: 0, duration: 0.6, ease: "power3.out" })
          gsap.to(video, { scale: 1.08, duration: 0.6 })
          gsap.to(overlay, { opacity: 0.45, duration: 0.4 })
        })

        item.addEventListener("mouseenter", () => {
          gsap.to(video, { scale: 1.25, duration: 0.6, ease: "power3.out" })
          gsap.to(overlay, {
            opacity: 0.8,
            background: "linear-gradient(to top, rgba(255,100,0,0.5), rgba(0,0,0,0.3))",
            duration: 0.5,
          })
        })
      })
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="products"
      className="relative py-32 px-6 bg-[#0d0d0d] text-white overflow-hidden"
    >
      {/* 🌌 Ambient glow background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[90vw] bg-gradient-to-r from-red-500/10 via-orange-600/10 to-rose-500/10 blur-[180px] rounded-full -z-10" />

      <div ref={containerRef} className="max-w-7xl mx-auto">
        <h2 className="text-5xl md:text-6xl font-extrabold mb-20 text-center tracking-tight">
          Our Products
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((product, index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) itemsRef.current[index] = el // ✅ avoids "undefined" ref assignment
              }}
              className="group relative cursor-pointer select-none will-change-transform"
            >
              {/* 🎥 Video Wrapper */}
              <div className="relative overflow-hidden rounded-3xl aspect-square shadow-[0_15px_40px_-10px_rgba(0,0,0,0.6)] bg-black/40 backdrop-blur-md">
                <video
                  src={product.video}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                <div className="overlay absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-40 transition-opacity duration-500" />
              </div>

              {/* 🧾 Text */}
              <div className="mt-5 text-center space-y-1">
                <h3 className="text-xl font-semibold tracking-wide group-hover:text-red-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400">{product.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
