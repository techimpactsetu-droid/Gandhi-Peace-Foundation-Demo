"use client";

import { motion } from "framer-motion";
import { HandHeart, Send } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function VolunteerPage() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-primary/5 py-16 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30"
            >
              <HandHeart className="w-10 h-10 text-primary-foreground" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-4xl md:text-5xl font-bold mb-4"
            >
              Become a <span className="text-primary">Volunteer</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Join our movement and contribute your time and skills towards building a better society based on Gandhian principles.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="py-16 container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto bg-card rounded-2xl shadow-xl border border-border p-8 md:p-12">
          <h2 className="font-heading text-2xl font-bold mb-8 text-center border-b pb-4">Registration Form</h2>
          
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input id="name" placeholder="John Doe" required className="bg-secondary/5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number *</Label>
                <Input id="mobile" type="tel" placeholder="+91 9876543210" required className="bg-secondary/5" />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="email">Email Address *</Label>
                <Input id="email" type="email" placeholder="john@example.com" required className="bg-secondary/5" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="city">City / District *</Label>
                <Input id="city" placeholder="New Delhi" required className="bg-secondary/5" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="profession">Profession / Occupation</Label>
              <Input id="profession" placeholder="e.g. Teacher, Student, Engineer" className="bg-secondary/5" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="interest">Area of Interest *</Label>
              <select 
                id="interest" 
                className="flex h-10 w-full rounded-md border border-input bg-secondary/5 px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                required
              >
                <option value="">Select an area of interest</option>
                <option value="human-rights">Human Rights</option>
                <option value="environment">Environment & Forests</option>
                <option value="education">Education & Youth</option>
                <option value="health">Healthcare & Sanitation</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability">Availability (Hours per week)</Label>
              <Input id="availability" type="number" min="1" max="100" placeholder="e.g. 5" className="bg-secondary/5" />
            </div>

            <Button type="submit" size="lg" className="w-full mt-8 rounded-full text-lg shadow-lg hover:scale-[1.02] transition-transform">
              Join The Movement <Send className="w-5 h-5 ml-2" />
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
}
