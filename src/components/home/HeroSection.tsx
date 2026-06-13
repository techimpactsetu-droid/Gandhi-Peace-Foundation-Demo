"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import gsap from "gsap";
import { Leaf } from "lucide-react";
import { Button } from "../ui/button";

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !bgRef.current) return;

    // Parallax background effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const xPos = (clientX / innerWidth - 0.5) * 20;
      const yPos = (clientY / innerHeight - 0.5) * 20;

      gsap.to(bgRef.current, {
        x: xPos,
        y: yPos,
        duration: 1.5,
        ease: "power2.out"
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20 pb-16"
    >
      {/* Animated Background */}
      <div className="absolute inset-0 z-0 bg-background overflow-hidden">
        <div 
          ref={bgRef}
          className="absolute inset-[-5%] w-[110%] h-[110%] opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 30%, var(--color-primary) 0%, transparent 20%),
                              radial-gradient(circle at 80% 70%, var(--color-accent) 0%, transparent 20%)`,
            filter: "blur(60px)"
          }}
        />
        {/* subtle grid or texture could go here */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 mix-blend-multiply dark:mix-blend-overlay"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 lg:px-8 flex flex-col items-center text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <div className="flex flex-col items-center justify-center mb-6">
            <motion.div 
              initial={{ rotate: -10, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ duration: 1, type: "spring", stiffness: 100 }}
              className="text-primary mb-4 bg-primary/10 p-4 rounded-full border border-primary/20 shadow-md"
            >
              <Leaf className="w-12 h-12" />
            </motion.div>
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/10 text-secondary-foreground font-semibold text-sm tracking-wide uppercase border border-border">
              Since 1963
            </span>
          </div>
          <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold text-foreground leading-tight mb-6">
            Building Peace, Justice & <br className="hidden md:block"/>
            <span className="text-primary relative inline-block">
              Sustainable Communities
              <svg className="absolute w-full h-4 -bottom-1 left-0 text-primary/30" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" fill="none" stroke="currentColor" strokeWidth="3" />
              </svg>
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            Empowering society through human rights advocacy, environmental protection, youth development, vocational training, and Gandhian principles.
          </p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <Button asChild size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full shadow-lg shadow-primary/25 hover:scale-105 transition-transform duration-300">
              <Link href="/donate">Support Our Mission</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full border-2 hover:bg-secondary/5 hover:scale-105 transition-transform duration-300">
              <Link href="/volunteer">Become A Volunteer</Link>
            </Button>
            <Button asChild variant="ghost" size="lg" className="w-full sm:w-auto text-lg h-14 px-8 rounded-full hover:bg-accent/10 hover:text-accent transition-all duration-300">
              <Link href="/about">Explore Our Work</Link>
            </Button>
          </motion.div>
        </motion.div>

      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll to explore</span>
        <motion.div 
          className="w-[2px] h-12 bg-primary/20 relative overflow-hidden"
        >
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-primary"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
