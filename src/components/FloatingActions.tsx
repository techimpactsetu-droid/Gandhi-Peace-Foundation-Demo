"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, HandHeart } from "lucide-react";
import { Button } from "./ui/button";

export function FloatingActions() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show floating buttons after scrolling past 300px
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 50, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-6 right-6 z-50 flex flex-col gap-3"
        >
          <Button
            asChild
            size="lg"
            className="rounded-full shadow-lg bg-white text-primary border border-primary hover:bg-primary hover:text-white transition-all duration-300"
          >
            <Link href="/volunteer">
              <HandHeart className="w-5 h-5 mr-2" />
              Volunteer
            </Link>
          </Button>
          
          <Button
            asChild
            size="lg"
            className="rounded-full shadow-lg bg-primary text-white hover:bg-primary/90 hover:scale-105 transition-all duration-300"
          >
            <Link href="/donate">
              <Heart className="w-5 h-5 mr-2 fill-current" />
              Donate Now
            </Link>
          </Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
