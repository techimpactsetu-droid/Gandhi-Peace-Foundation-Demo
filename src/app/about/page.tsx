"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";

const timeline = [
  { year: "1963", title: "Foundation Established", description: "The Gandhi Peace Foundation was established in New Delhi." },
  { year: "1975", title: "National Peace Initiatives", description: "Launched massive peace campaigns across rural India." },
  { year: "1990", title: "Global Recognition", description: "Recognized internationally for outstanding contribution to human rights." },
  { year: "2005", title: "Youth Empowerment", description: "Started dedicated vocational and leadership programs for youth." },
  { year: "2020", title: "Pandemic Relief", description: "Provided extensive relief and medical support to marginalized communities." }
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      
      {/* Hero Section */}
      <section className="bg-secondary/5 py-20 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-bold mb-6 text-foreground"
          >
            Our <span className="text-primary">History & Mission</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground"
          >
            Carrying forward the legacy of Mahatma Gandhi through truth, non-violence, and service to humanity.
          </motion.p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary/5 p-10 rounded-2xl border border-primary/20"
          >
            <h2 className="font-heading text-3xl font-bold mb-4 text-primary">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To promote peace, human rights, environmental sustainability, youth empowerment, vocational training, and Gandhian values for holistic social development.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-accent/5 p-10 rounded-2xl border border-accent/20"
          >
            <h2 className="font-heading text-3xl font-bold mb-4 text-accent">Our Vision</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              A peaceful, just, and self-reliant society where the marginalized are empowered, and harmony exists between humanity and nature.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-20 bg-secondary/5">
        <div className="container mx-auto px-4 lg:px-8">
          <h2 className="text-center font-heading text-4xl font-bold mb-16 text-foreground">Our Journey</h2>
          
          <div className="relative max-w-4xl mx-auto">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-border -translate-x-1/2" />
            
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col md:flex-row items-center justify-between mb-12 ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                <div className="w-full md:w-5/12" />
                
                <div className="absolute left-4 md:left-1/2 w-6 h-6 bg-primary rounded-full border-4 border-background -translate-x-1/2 z-10 shadow-lg" />
                
                <div className="w-full pl-12 md:pl-0 md:w-5/12">
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <span className="text-primary font-bold text-xl mb-2 block">{item.year}</span>
                      <h3 className="font-heading font-bold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Chairman's Message */}
      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="bg-card rounded-3xl overflow-hidden shadow-2xl border border-border">
          <div className="grid md:grid-cols-2">
            <div className="relative h-[400px] md:h-auto">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1544717305-2782549b5136?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center grayscale opacity-80 mix-blend-multiply" />
            </div>
            <div className="p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="font-heading text-3xl font-bold mb-6">Chairman's Message</h2>
              <p className="text-lg text-muted-foreground italic leading-relaxed mb-6">
                "In a world increasingly driven by conflict, the timeless relevance of Mahatma Gandhi's principles shines brighter than ever. We must strive to build communities rooted in compassion, equality, and sustainability. Our foundation remains committed to serving the unserved and reaching the unreached."
              </p>
              <div>
                <p className="font-bold text-foreground">Kumar Prashant</p>
                <p className="text-primary text-sm font-semibold uppercase tracking-wider">Chairman, GPF</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
