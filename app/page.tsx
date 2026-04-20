"use client";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Properties from "@/components/Properties";
import Marquee from "@/components/Marquee";
import Services from "@/components/Services";
import Listings from "@/components/WhyUs";
import Team from "@/components/Team";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!preloaderDone) return;
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    const raf = (time: number) => { lenis.raf(time); ScrollTrigger.update(); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, [preloaderDone]);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;
    let cx = 0, cy = 0, fx = 0, fy = 0;
    const onMove = (e: MouseEvent) => {
      cx = e.clientX; cy = e.clientY;
      gsap.to(cursor, { x: cx, y: cy, duration: 0, overwrite: true });
    };
    let rafId: number;
    const animate = () => {
      fx += (cx - fx) * 0.1; fy += (cy - fy) * 0.1;
      gsap.set(follower, { x: fx, y: fy });
      rafId = requestAnimationFrame(animate);
    };
    window.addEventListener("mousemove", onMove);
    animate();
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(rafId); };
  }, []);

  useEffect(() => {
    if (!preloaderDone) return;
    gsap.fromTo("body", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" });
  }, [preloaderDone]);

  return (
    <>
      <div ref={cursorRef} className="cursor hidden md:block" />
      <div ref={followerRef} className="cursor-follower hidden md:block" />

      {!preloaderDone && <Preloader onDone={() => setPreloaderDone(true)} />}

      <div style={{ visibility: preloaderDone ? "visible" : "hidden" }}>
        <ScrollProgress />
        <Navbar />
        <Hero />
        <section id="stats"><Stats /></section>
        <About />
        <Properties />
        <Marquee />
        <Services />
        <Listings />
        <Team />
        <CTA />
        <Footer />
      </div>
    </>
  );
}
