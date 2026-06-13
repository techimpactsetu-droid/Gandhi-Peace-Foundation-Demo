"use client";

import { motion } from "framer-motion";
import { Download, FileText, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const publications = [
  {
    title: "The Relevance of Non-Violence in Modern Conflicts",
    type: "Research Paper",
    author: "Dr. Anil Kumar",
    year: "2023",
    size: "2.4 MB",
  },
  {
    title: "Annual Impact Report 2022-2023",
    type: "Report",
    author: "GPF Foundation",
    year: "2023",
    size: "5.1 MB",
  },
  {
    title: "Sustainable Agriculture: A Gandhian Approach",
    type: "Article",
    author: "Meera Singh",
    year: "2022",
    size: "1.8 MB",
  },
  {
    title: "Youth and Nation Building",
    type: "Publication",
    author: "Prof. R.K. Sharma",
    year: "2021",
    size: "3.2 MB",
  },
  {
    title: "Water Conservation Techniques in Rural India",
    type: "Research Paper",
    author: "Dr. V. Patel",
    year: "2021",
    size: "4.5 MB",
  },
];

export default function ResearchPage() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-secondary/5 py-16 border-b border-border">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="font-heading text-4xl md:text-5xl font-bold mb-4"
            >
              Research & <span className="text-support">Publications</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg mb-8"
            >
              Explore our library of research papers, impact reports, and articles dedicated to social development.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="relative max-w-xl mx-auto"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                type="text" 
                placeholder="Search publications by title, author, or keyword..." 
                className="pl-12 h-14 rounded-full bg-card shadow-sm border-border text-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 lg:px-8 max-w-5xl">
        <div className="flex flex-col gap-4">
          {publications.map((pub, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="bg-card hover:bg-secondary/5 border border-border p-6 rounded-xl shadow-sm transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl mb-1 group-hover:text-primary transition-colors">
                    {pub.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                    <span className="font-medium text-foreground">{pub.type}</span>
                    <span>&bull;</span>
                    <span>{pub.author}</span>
                    <span>&bull;</span>
                    <span>{pub.year}</span>
                    <span>&bull;</span>
                    <span>{pub.size}</span>
                  </div>
                </div>
              </div>
              
              <div className="sm:shrink-0 self-end sm:self-center">
                <Button variant="outline" className="gap-2 group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <Download className="w-4 h-4" /> Download PDF
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="ghost" size="lg">Load More Publications</Button>
        </div>
      </section>
    </div>
  );
}
