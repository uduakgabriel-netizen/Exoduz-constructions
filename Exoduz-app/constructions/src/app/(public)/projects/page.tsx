"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ScrollFocusCard from "@/components/ui/ScrollFocusCard";
import { featuredProjects } from "@/data/mockData";
import { ArrowRight, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

// Cinematic transition configuration
const CINEMATIC_TRANSITION = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1]
} as const;

// More mock projects to fill the grid
const allProjects = [
  ...featuredProjects,
  {
    id: "wonder-court-2",
    name: "Wonder Court Phase 2",
    category: "Residential",
    value: "₦65M",
    location: "Lekki, Lagos",
    image: "/images/FB_IMG_1781704017332.jpg",
    budgetRange: "₦50M – ₦100M",
  },
  {
    id: "mini-bungalows",
    name: "Standard Bungalows",
    category: "Residential",
    value: "₦45M",
    location: "Ibeju-Lekki, Lagos",
    image: "/images/FB_IMG_1781704009062.jpg",
    budgetRange: "Under ₦50M",
  },
  {
    id: "banana-island-villa",
    name: "Banana Island Villa",
    category: "Luxury",
    value: "₦250M",
    location: "Banana Island, Lagos",
    image: "/images/FB_IMG_1781704068448.jpg",
    budgetRange: "₦100M+",
  },
];

const categories = ["All Projects", "Under ₦50M", "₦50M – ₦100M", "₦100M+"];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All Projects");

  const filteredProjects = activeFilter === "All Projects" 
    ? allProjects 
    : allProjects.filter(p => p.budgetRange === activeFilter);

  return (
    <div className="flex flex-col">
      <PageHero 
        title="Our Projects" 
        subtitle="A showcase of our commitment to quality across Nigeria."
      />
      
      {/* Category Filters */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={cn(
                  "px-8 py-3 rounded-full text-sm font-bold transition-all duration-300",
                  activeFilter === category
                    ? "bg-accent text-white shadow-lg"
                    : "bg-brand-bg text-primary hover:bg-primary/5"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-brand-bg min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {filteredProjects.map((project, i) => (
              <Reveal key={project.id} delay={0}>
                <ScrollFocusCard>
                  <motion.div 
                    initial="idle"
                    whileHover="hover"
                    whileTap="hover"
                    className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
                  >
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                      quality={95}
                    />
                    
                    {/* Base Gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Idle State Label (Glassmorphism Pill) */}
                    <motion.div
                      variants={{
                        idle: { opacity: 1, y: 0 },
                        hover: { opacity: 0, y: -20 }
                      }}
                      transition={CINEMATIC_TRANSITION}
                      className="absolute bottom-8 left-8 right-8 z-10"
                    >
                      <div className="glass-card-dark px-6 py-4 border border-white/20 shadow-2xl">
                        <span className="text-accent font-bold text-xs uppercase tracking-widest mb-1 block">{project.category}</span>
                        <h3 className="text-xl font-bold text-white tracking-tight">{project.name}</h3>
                      </div>
                    </motion.div>

                    {/* Rising Detail Overlay (Glassmorphism Reveal) */}
                    <motion.div 
                      variants={{
                        idle: { y: "100%" },
                        hover: { y: 0 }
                      }}
                      transition={CINEMATIC_TRANSITION}
                      className="absolute inset-0 bg-primary/80 backdrop-blur-2xl p-10 z-20 border-t border-white/10"
                    >
                      <motion.div 
                        variants={{
                          idle: { opacity: 0, y: 40 },
                          hover: { opacity: 1, y: 0 }
                        }}
                        transition={{ ...CINEMATIC_TRANSITION, delay: 0.1 }}
                        className="h-full flex flex-col justify-end items-center text-center"
                      >
                        <span className="text-accent font-bold text-sm uppercase tracking-widest mb-3 block">{project.category}</span>
                        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">{project.name}</h3>
                        <p className="text-white/80 text-base mb-8 flex items-center">
                          <MapPin size={18} className="mr-3 text-accent" />
                          {project.location}
                        </p>
                        <Link 
                          href={`/projects/${project.id}`} 
                          className="bg-accent hover:bg-accent-hover text-white px-10 py-4 rounded-full font-bold transition-all shadow-xl inline-flex items-center hover:scale-105"
                        >
                          Explore Project <ArrowRight size={20} className="ml-2" />
                        </Link>
                      </motion.div>
                    </motion.div>
                    
                    {/* Value Badge */}
                    <motion.div 
                      variants={{
                        idle: { opacity: 1, scale: 1 },
                        hover: { opacity: 0, scale: 0.8 }
                      }}
                      transition={CINEMATIC_TRANSITION}
                      className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-black text-primary shadow-xl z-10"
                    >
                      {project.value}
                    </motion.div>
                  </motion.div>
                </ScrollFocusCard>
              </Reveal>
            ))}
          </div>
          
          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-text-dark/40 italic">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
