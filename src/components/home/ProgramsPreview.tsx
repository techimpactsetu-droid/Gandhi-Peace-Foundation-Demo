"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

const programs = [
  {
    title: "Rural Education Initiative",
    category: "Education",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop",
    impact: "15,000+ Students Reached",
  },
  {
    title: "Women Empowerment Centers",
    category: "Vocational Training",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=2070&auto=format&fit=crop",
    impact: "5,000+ Women Trained",
  },
  {
    title: "Clean Water Project",
    category: "Environment",
    image: "https://loremflickr.com/2070/800/water,nature?lock=1",
    impact: "50+ Villages Covered",
  },
];

export function ProgramsPreview() {
  return (
    <section className="py-24 bg-secondary/5">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 text-primary font-bold uppercase tracking-wider text-sm mb-4">
              <span className="w-8 h-[2px] bg-primary"></span>
              Active Initiatives
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground">
              Programs Making a Real Difference
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/programs">View All Programs <ArrowRight className="w-4 h-4 ml-2" /></Link>
            </Button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-2xl overflow-hidden shadow-lg bg-card"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <div className="absolute inset-0 bg-secondary/20 group-hover:bg-transparent transition-colors z-10" />
                <div 
                  className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${program.image})` }}
                />
                <div className="absolute top-4 left-4 z-20">
                  <span className="bg-background/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full text-foreground">
                    {program.category}
                  </span>
                </div>
              </div>
              <div className="p-6 relative z-20 bg-card">
                <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                <div className="flex items-center justify-between mt-4 border-t border-border pt-4">
                  <span className="text-sm font-semibold text-primary">
                    {program.impact}
                  </span>
                  <Button asChild variant="ghost" size="sm" className="p-0 hover:bg-transparent hover:text-accent">
                    <Link href={`/programs`}>Read More &rarr;</Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
