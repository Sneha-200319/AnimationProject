"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { registerGSAP } from "../utils/gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const carRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    registerGSAP();

    const ctx = gsap.context(() => {
      if (!sectionRef.current || !statsRef.current || !carRef.current || !headlineRef.current) return;

      //Initial state
      gsap.set(statsRef.current, { opacity: 0, y: 60 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200",
          scrub: 1.4,
          pin: true,
        },
      });

      //Car movement (smooth and premium)
      tl.to(carRef.current, {
        x: -1250,
        scale: 1.12,
        ease: "none",
        duration: 2,
      });

      //Headline fades out gradually during movement
      tl.to(
        headlineRef.current,
        {
          opacity: 0.2,
          y: -40,
          ease: "none",
          duration: 1,
        },
        0
      );

      //Stats appear after car completes
      tl.to(statsRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hero-bg relative h-screen overflow-hidden"
    >
      {/* HEADLINE */}
      <div
        ref={headlineRef}
        className="absolute top-20 w-full text-center text-6xl md:text-7xl font-extrabold tracking-[0.65em] glow z-30 transition-opacity"
      >
        W E L C O M E &nbsp; I T Z F I Z Z
      </div>

      {/* CAR */}
      <div
        ref={carRef}
        className="absolute bottom-28 right-0 z-20 will-change-transform"
      >
        <Image
          src="/car.png"
          alt="Car"
          width={950}
          height={400}
          priority
          className="drop-shadow-2xl"
        />
      </div>

      {/* GROUND DEPTH SHADOW */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2  w-[700px] h-20 bg-black/60  blur-3xl rounded-full z-10" />

      {/* STATS */}
      <div
        ref={statsRef}
        className="absolute bottom-36 left-1/2 -translate-x-1/2 flex flex-col md:flex-row gap-16 justify-center items-center  z-40"
      >
        <div className="glass px-14 py-8 min-w-[220px] text-center">
          <h2 className="text-4xl font-bold text-blue-400">98%</h2>
          <p className="text-gray-300 mt-3">Performance Boost</p>
        </div>

        <div className="glass px-14 py-8 min-w-[220px] text-center">
          <h2 className="text-4xl font-bold text-pink-400">120+</h2>
          <p className="text-gray-300 mt-3">Projects Delivered</p>
        </div>

        <div className="glass px-14 py-8 min-w-[220px] text-center">
          <h2 className="text-4xl font-bold text-green-400">4.9★</h2>
          <p className="text-gray-300 mt-3">Client Rating</p>
        </div>
      </div>
    </section>
  );
}