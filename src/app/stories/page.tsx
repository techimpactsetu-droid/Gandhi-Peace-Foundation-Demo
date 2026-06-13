"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  {
    name: "Ramesh Devi",
    role: "Beneficiary, Women Empowerment",
    image: "https://loremflickr.com/1000/1000/indian,woman?lock=2",
    quote: "The vocational training center gave me the skills to start my own tailoring business. Today, I am financially independent and can afford to send my children to school.",
    location: "Varanasi, UP",
  },
  {
    name: "Suresh Kumar",
    role: "Volunteer, Clean Water Project",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1000&auto=format&fit=crop",
    quote: "Working with GPF to build check dams in my village changed everything. Seeing water in our wells during summer for the first time in a decade was a miracle.",
    location: "Alwar, Rajasthan",
  },
  {
    name: "Aarti Singh",
    role: "Student, Rural Education",
    image: "https://loremflickr.com/1000/1000/student,girl?lock=3",
    quote: "The free education initiative allowed me to continue my studies after 8th grade. Now, I am in college studying to become a teacher to help others in my village.",
    location: "Patna, Bihar",
  }
];

export default function StoriesPage() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-primary/5 py-16 border-b border-border text-center">
        <div className="container mx-auto px-4 lg:px-8 max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Success <span className="text-primary">Stories</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Real voices, real impact. Read about the lives transformed through our community initiatives.
          </motion.p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8">
        <div className="flex flex-col gap-16">
          {stories.map((story, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/3]">
                  <img src={story.image} alt={story.name} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
                </div>
              </div>
              
              <div className="w-full md:w-1/2 relative">
                <Quote className="absolute -top-6 -left-6 w-16 h-16 text-primary/10 rotate-180" />
                <p className="text-xl md:text-2xl text-foreground font-heading italic leading-relaxed mb-8 relative z-10">
                  "{story.quote}"
                </p>
                <div>
                  <h3 className="font-bold text-xl text-primary">{story.name}</h3>
                  <p className="text-muted-foreground font-medium">{story.role}</p>
                  <p className="text-sm text-secondary-foreground/60 uppercase tracking-wider mt-1">{story.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
