"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

const programs = [
  {
    title: "Rural Education Initiative",
    category: "Education",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop",
    objectives: "Provide quality primary education to children in remote villages.",
    impact: "15,000+ Students Reached",
    location: "Bihar & Jharkhand",
  },
  {
    title: "Women Empowerment Centers",
    category: "Vocational Training",
    image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=2070&auto=format&fit=crop",
    objectives: "Establish centers to teach tailoring, crafts, and computer skills.",
    impact: "5,000+ Women Trained",
    location: "Uttar Pradesh",
  },
  {
    title: "Clean Water Project",
    category: "Environment",
    image: "https://loremflickr.com/2070/800/water,nature?lock=1",
    objectives: "Build check dams and rainwater harvesting systems.",
    impact: "50+ Villages Covered",
    location: "Rajasthan",
  },
  {
    title: "Youth Leadership Camps",
    category: "Youth Affairs",
    image: "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=2070&auto=format&fit=crop",
    objectives: "Train youth in community organizing and Gandhian leadership.",
    impact: "1,200+ Leaders Trained",
    location: "National",
  },
];

export default function ProgramsPage() {
  return (
    <div className="pt-24 pb-16 bg-background">
      <section className="bg-accent/5 py-16 border-b border-border text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Programs & <span className="text-accent">Initiatives</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Turning philosophy into action through structured, impactful community programs.
          </motion.p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-12">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border flex flex-col md:flex-row group"
            >
              <div className="md:w-5/12 relative h-64 md:h-auto overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                  style={{ backgroundImage: `url(${program.image})` }}
                />
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-primary text-primary-foreground px-3 py-1 text-xs font-bold uppercase tracking-wider rounded-full shadow-md">
                    {program.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 md:w-7/12 flex flex-col justify-center">
                <h2 className="font-heading text-3xl font-bold mb-4 group-hover:text-primary transition-colors">
                  {program.title}
                </h2>
                
                <div className="mb-6">
                  <h3 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wider text-muted-foreground">Objectives</h3>
                  <p className="text-secondary-foreground/80 leading-relaxed">
                    {program.objectives}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-secondary/5 px-4 py-2 rounded-lg border border-border">
                    <Users className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{program.impact}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-secondary/5 px-4 py-2 rounded-lg border border-border">
                    <MapPin className="w-5 h-5 text-accent" />
                    <span className="text-sm font-medium">{program.location}</span>
                  </div>
                </div>

                <div>
                  <Button asChild>
                    <Link href={`/donate`}>
                      Support This Program <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
