"use client";

import { motion } from "framer-motion";
import { BookOpen, Sprout, Droplets, Users, HeartHandshake, Briefcase } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const focusAreas = [
  {
    title: "Human Rights",
    description: "Advocating for justice, equality, and the protection of basic human rights for all. We provide legal aid, conduct awareness camps, and campaign against human rights violations.",
    icon: <Users className="w-10 h-10 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
  {
    title: "Environment & Forests",
    description: "Promoting sustainability, afforestation, and environmental conservation. Initiatives include massive tree plantation drives and advocating for eco-friendly policies.",
    icon: <Sprout className="w-10 h-10 text-support" />,
    color: "border-support/20 hover:border-support",
  },
  {
    title: "Water Resources",
    description: "Implementing water conservation, sanitation, and clean drinking water initiatives. Building check dams and rainwater harvesting systems in drought-prone regions.",
    icon: <Droplets className="w-10 h-10 text-accent" />,
    color: "border-accent/20 hover:border-accent",
  },
  {
    title: "Vocational Training",
    description: "Empowering communities through skill development and livelihood programs. Training centers offer courses in tailoring, computers, and rural entrepreneurship.",
    icon: <Briefcase className="w-10 h-10 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
  {
    title: "Youth Affairs",
    description: "Engaging and guiding the youth towards constructive nation-building activities through leadership camps and peace building workshops.",
    icon: <BookOpen className="w-10 h-10 text-secondary-foreground" />,
    color: "border-secondary-foreground/20 hover:border-secondary-foreground",
  },
  {
    title: "Peace & Social Justice",
    description: "Fostering communal harmony and resolving conflicts through Gandhian non-violence. Establishing Shanti Sena (Peace Brigades) to mediate local disputes.",
    icon: <HeartHandshake className="w-10 h-10 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
];

export default function FocusAreasPage() {
  return (
    <div className="pt-24 pb-16 bg-background">
      <section className="bg-primary/5 py-16 border-b border-border text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Our <span className="text-primary">Focus Areas</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Comprehensive interventions to drive systemic change and uplift society.
          </motion.p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {focusAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full group bg-card border-2 ${area.color} transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}>
                <CardHeader>
                  <div className="w-20 h-20 rounded-2xl bg-secondary/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <CardTitle className="font-heading text-2xl">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground leading-relaxed">
                    {area.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
