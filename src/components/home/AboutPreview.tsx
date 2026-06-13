"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";

export function AboutPreview() {
  return (
    <section className="py-24 bg-background overflow-hidden relative">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm">
              <span className="w-8 h-[2px] bg-primary"></span>
              About Us
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
              A Legacy of <span className="text-accent">Peace</span> and Social Development
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Founded in 1963, the Gandhi Peace Foundation is a premier non-government organization dedicated to promoting the teachings of Mahatma Gandhi. We strive to create sustainable communities, advocate for human rights, and empower the youth.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our comprehensive approach addresses root causes of social issues through vocational training, environmental campaigns, and community development.
            </p>
            
            <div className="pt-4">
              <Button asChild size="lg" className="rounded-full shadow-lg hover:scale-105 transition-transform">
                <Link href="/about">Discover Our History</Link>
              </Button>
            </div>
          </motion.div>

          {/* Image Grid */}
          <div className="relative h-full min-h-[500px]">
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="absolute top-0 right-0 w-4/5 h-[400px] rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="w-full h-full bg-secondary/20 bg-[url('https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
            </motion.div>

            {/* Accent Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: -50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="absolute bottom-0 left-0 w-3/5 h-[300px] rounded-2xl overflow-hidden shadow-2xl border-8 border-background"
            >
              <div className="w-full h-full bg-primary/20 bg-[url('https://images.unsplash.com/photo-1593113544331-5915d5ce9204?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center" />
            </motion.div>
            
            {/* Decorative Element */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute top-10 left-10 w-24 h-24 rounded-full border-[12px] border-dashed border-accent/20"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
