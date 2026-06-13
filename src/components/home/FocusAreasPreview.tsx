"use client";

import { motion } from "framer-motion";
import { BookOpen, Sprout, Droplets, Users, HeartHandshake, Briefcase } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";

const focusAreas = [
  {
    title: "Human Rights",
    description: "Advocating for justice, equality, and the protection of basic human rights for all.",
    icon: <Users className="w-8 h-8 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
  {
    title: "Environment & Forests",
    description: "Promoting sustainability, afforestation, and environmental conservation.",
    icon: <Sprout className="w-8 h-8 text-support" />,
    color: "border-support/20 hover:border-support",
  },
  {
    title: "Water Resources",
    description: "Implementing water conservation, sanitation, and clean drinking water initiatives.",
    icon: <Droplets className="w-8 h-8 text-accent" />,
    color: "border-accent/20 hover:border-accent",
  },
  {
    title: "Vocational Training",
    description: "Empowering communities through skill development and livelihood programs.",
    icon: <Briefcase className="w-8 h-8 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
  {
    title: "Youth Affairs",
    description: "Engaging and guiding the youth towards constructive nation-building activities.",
    icon: <BookOpen className="w-8 h-8 text-secondary-foreground" />,
    color: "border-secondary-foreground/20 hover:border-secondary-foreground",
  },
  {
    title: "Peace & Social Justice",
    description: "Fostering communal harmony and resolving conflicts through Gandhian non-violence.",
    icon: <HeartHandshake className="w-8 h-8 text-primary" />,
    color: "border-primary/20 hover:border-primary",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export function FocusAreasPreview() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] -z-10" />

      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center justify-center gap-2 text-primary font-bold uppercase tracking-wider text-sm mb-4">
              <span className="w-8 h-[2px] bg-primary"></span>
              Our Focus Areas
              <span className="w-8 h-[2px] bg-primary"></span>
            </div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-6">
              Empowering Society Across Multiple Fronts
            </h2>
            <p className="text-muted-foreground text-lg">
              We work comprehensively across various sectors to ensure holistic development and upliftment of marginalized communities.
            </p>
          </motion.div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {focusAreas.map((area, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className={`h-full group bg-card border-2 ${area.color} transition-all duration-300 hover:shadow-xl hover:-translate-y-2`}>
                <CardHeader>
                  <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    {area.icon}
                  </div>
                  <CardTitle className="font-heading text-2xl">{area.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base text-muted-foreground mb-6">
                    {area.description}
                  </CardDescription>
                  <Button variant="link" asChild className="p-0 h-auto text-primary font-bold group-hover:text-primary/80">
                    <Link href="/focus-areas">Learn More &rarr;</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
