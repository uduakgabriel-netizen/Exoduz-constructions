"use client";

import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import ScrollFocusCard from "@/components/ui/ScrollFocusCard";
import { services } from "@/data/mockData";
import { motion } from "framer-motion";
import { 
  Building2, 
  Home as HomeIcon, 
  Briefcase, 
  Droplets, 
  CheckCircle, 
  FileText,
  ArrowRight,
  Search,
  PenTool,
  Hammer,
  Key
} from "lucide-react";

// Cinematic easing and duration
const CINEMATIC_TRANSITION = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1]
} as const;

export default function ServicesPage() {
  return (
    <div className="flex flex-col">
      <PageHero 
        title="Our Services" 
        subtitle="Comprehensive construction and engineering solutions tailored for excellence."
      />
      
      {/* Services Grid */}
      <section className="py-24 bg-brand-bg min-h-[600px]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {services.map((service, i) => {
              const Icon = {
                Building2, Home: HomeIcon, Briefcase, Droplets, CheckCircle, FileText
              }[service.icon === "Home" ? "Home" : service.icon] as any;

              return (
                <Reveal key={service.id} delay={i * 100}>
                  <ScrollFocusCard>
                    <motion.div 
                      initial="idle"
                      whileHover="hover"
                      whileTap="hover"
                      className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
                    >
                      {/* Background Image with Scale Animation */}
                      <Image 
                        src={service.image || ""} 
                        alt={service.title} 
                        fill 
                        className="object-cover transition-transform duration-[2000ms] group-hover:scale-110" 
                        quality={95}
                      />
                      
                      {/* Base Overlay (Subtle gradient for depth) */}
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
                        <div className="glass-card-dark inline-flex items-center px-6 py-4 border border-white/20 shadow-2xl">
                          <div className="bg-accent p-2 rounded-lg mr-4">
                            <Icon className="text-white" size={20} />
                          </div>
                          <h4 className="text-xl font-bold text-white tracking-tight">{service.title}</h4>
                        </div>
                      </motion.div>

                      {/* Rising Detail Overlay (Glassmorphism Reveal) */}
                      <motion.div
                        variants={{
                          idle: { y: "100%" },
                          hover: { y: 0 }
                        }}
                        transition={CINEMATIC_TRANSITION}
                        className="absolute inset-0 bg-primary/80 backdrop-blur-2xl p-10 flex flex-col justify-center text-center z-20 border-t border-white/10"
                      >
                        <div className="flex flex-col items-center">
                          <div className="bg-accent p-4 rounded-3xl shadow-xl mb-6">
                            <Icon className="text-white" size={32} />
                          </div>
                          <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">{service.title}</h4>
                          <p className="text-white/80 leading-relaxed mb-8 text-sm max-w-xs">
                            {service.description} We bring excellence and innovative engineering to every square foot.
                          </p>
                          <Link href="/services" className="bg-accent hover:bg-accent-hover text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg flex items-center">
                            Learn More <ArrowRight size={18} className="ml-2" />
                          </Link>
                        </div>
                      </motion.div>
                    </motion.div>
                  </ScrollFocusCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-primary text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Workflow</h2>
              <h3 className="text-3xl md:text-4xl font-bold">Our Project Process</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-accent/30 -translate-y-1/2 z-0"></div>
            
            {[
              { title: "Consultation", desc: "Understanding your vision, budget, and requirements.", icon: Search },
              { title: "Design", desc: "Developing detailed architectural and engineering plans.", icon: PenTool },
              { title: "Construction", desc: "Executing the build with precision and safety focus.", icon: Hammer },
              { title: "Handover", desc: "Final inspections and delivering the keys to your project.", icon: Key },
            ].map((step, i) => (
              <Reveal key={i} delay={i * 200} className="relative z-10">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center mb-6 shadow-xl border-4 border-primary">
                    <step.icon size={32} />
                  </div>
                  <h4 className="text-xl font-bold mb-4">{step.title}</h4>
                  <p className="text-text-light/70 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Solution CTA */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Reveal>
            <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">Need a Custom Solution?</h3>
            <p className="text-text-dark/70 text-lg mb-10 leading-relaxed">
              Every project is unique. Our team of experts is ready to discuss your specific needs and provide a tailored engineering and construction plan that fits your goals.
            </p>
            <Link href="/contact" className="btn-gold px-12 py-5 text-lg">
              Contact Us Today
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
