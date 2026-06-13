"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "National Peace Conference 2026",
    date: "August 15, 2026",
    time: "10:00 AM - 05:00 PM",
    location: "Vigyan Bhavan, New Delhi",
    type: "Conference",
    description: "An annual gathering of peace activists, scholars, and youth leaders to discuss contemporary challenges and Gandhian solutions.",
  },
  {
    title: "Youth Leadership Workshop",
    date: "September 02, 2026",
    time: "09:00 AM - 04:00 PM",
    location: "GPF Headquarters, New Delhi",
    type: "Workshop",
    description: "Interactive sessions for young individuals focusing on community organizing and non-violent communication.",
  },
  {
    title: "Environmental Sustainability Seminar",
    date: "October 02, 2026",
    time: "11:00 AM - 02:00 PM",
    location: "Gandhi Smriti, Delhi",
    type: "Seminar",
    description: "On the occasion of Gandhi Jayanti, experts will discuss sustainable agriculture and rural self-reliance.",
  },
  {
    title: "Community Dialogue on Water Conservation",
    date: "November 10, 2026",
    time: "02:00 PM - 05:00 PM",
    location: "Jaipur, Rajasthan",
    type: "Community Meeting",
    description: "A grassroots meeting involving local farmers and experts to plan new water harvesting structures.",
  },
];

export default function EventsPage() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-primary/5 py-16 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Upcoming <span className="text-primary">Events</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg"
          >
            Join our conferences, workshops, and community meetings. Participate in the dialogue for change.
          </motion.p>
        </div>
      </section>

      <section className="py-20 container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="relative border-l-2 border-primary/20 pl-6 md:pl-10 space-y-12">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[31px] md:-left-[47px] top-0 w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
              
              <div className="bg-card hover:bg-secondary/5 border border-border p-6 md:p-8 rounded-2xl shadow-sm transition-all group">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                  
                  <div className="flex-1">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider rounded-full mb-3">
                      {event.type}
                    </span>
                    <h3 className="font-heading text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {event.description}
                    </p>
                    <div className="flex flex-wrap gap-4 text-sm font-medium text-secondary-foreground/80">
                      <div className="flex items-center gap-1.5 bg-background border border-border px-3 py-1.5 rounded-md">
                        <Calendar className="w-4 h-4 text-primary" /> {event.date}
                      </div>
                      <div className="flex items-center gap-1.5 bg-background border border-border px-3 py-1.5 rounded-md">
                        <Clock className="w-4 h-4 text-primary" /> {event.time}
                      </div>
                      <div className="flex items-center gap-1.5 bg-background border border-border px-3 py-1.5 rounded-md">
                        <MapPin className="w-4 h-4 text-primary" /> {event.location}
                      </div>
                    </div>
                  </div>
                  
                  <div className="md:shrink-0 flex items-center md:items-start">
                    <Button className="w-full md:w-auto shadow-sm">
                      Register Now
                    </Button>
                  </div>
                  
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button variant="outline" size="lg" className="rounded-full">Load Past Events</Button>
        </div>
      </section>
    </div>
  );
}
