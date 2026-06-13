"use client";

import { motion } from "framer-motion";

const images = [
  "https://images.unsplash.com/photo-1542810634-71277d95dcbb?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?q=80&w=1000&auto=format&fit=crop",
  "https://loremflickr.com/1000/800/community,people?lock=4",
  "https://loremflickr.com/1000/1200/education,rural?lock=5",
  "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1000&auto=format&fit=crop",
  "https://loremflickr.com/1000/900/nature,planting?lock=6",
  "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000&auto=format&fit=crop",
];

const categories = ["All", "Events", "Workshops", "Community", "Environment", "Youth"];

export default function GalleryPage() {
  return (
    <div className="pt-24 pb-16 bg-background min-h-screen">
      <section className="bg-secondary/5 py-16 border-b border-border text-center">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-4"
          >
            Photo <span className="text-primary">Gallery</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
          >
            Glimpses of our impact across various communities and initiatives.
          </motion.p>
        </div>
      </section>

      <section className="py-12 container mx-auto px-4 lg:px-8">
        
        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                idx === 0 
                ? "bg-primary text-primary-foreground shadow-md" 
                : "bg-secondary/10 text-secondary-foreground hover:bg-primary/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="break-inside-avoid relative group rounded-xl overflow-hidden cursor-pointer bg-card shadow-sm border border-border"
            >
              <img 
                src={src} 
                alt={`Gallery item ${index + 1}`} 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-primary-foreground font-bold font-heading text-xl">View</span>
              </div>
            </motion.div>
          ))}
        </div>

      </section>
    </div>
  );
}
