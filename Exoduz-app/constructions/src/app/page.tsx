"use client";

import Link from "next/link";
import Image from "next/image";
import { 
  ArrowRight, 
  MapPin,
  Building2, 
  Clock, 
  Users, 
  ShieldCheck,
  Home as HomeIcon, 
  Briefcase, 
  CheckCircle, 
  FileText,
  Quote
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import CountUp from "@/components/ui/CountUp";
import ScrollFocusCard from "@/components/ui/ScrollFocusCard";
import { services, featuredProjects, testimonials } from "@/data/mockData";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Cinematic easing for ultra-smooth decelerating motion
const CINEMATIC_TRANSITION = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1]
} as const;

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const categories = ["All Projects", "Under ₦50M", "₦50M – ₦100M", "₦100M+"];

  const filteredProjects = activeFilter === "All Projects" 
    ? featuredProjects 
    : featuredProjects.filter(p => p.budgetRange === activeFilter);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="/images/FB_IMG_1781704045538.jpg"
          >
            <source 
              src="/videos/hero.mp4" 
              type="video/mp4" 
            />
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10" />
        </div>
        
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
              Building Luxury Homes – <br />
              <span className="text-accent">50+ Projects Delivered Across Lagos</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto font-light leading-relaxed">
              Premium residential & commercial construction services. From foundation to finishing, we bring your dream home to life.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                View Our Projects
              </button>
              <a href="https://wa.link/zsheho" target="_blank" rel="noopener noreferrer" className="btn-primary bg-accent/80 backdrop-blur-sm">
                WhatsApp Us
              </a>
            </div>
          </Reveal>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full"></div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative z-30 py-12 mx-4 md:mx-auto max-w-6xl">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Projects Delivered", value: 50, suffix: "+", icon: Building2 },
              { label: "Years Experience", value: 10, suffix: "+", icon: Clock },
              { label: "Followers", value: 59.3, suffix: "K", icon: Users, decimals: 1 },
              { label: "Luxury Projects", value: 95, suffix: "M+", icon: ShieldCheck, prefix: "₦" },
            ].map((stat, i) => (
              <div key={i} className="glass-card p-8 text-center flex flex-col items-center justify-center border border-white/30 shadow-2xl">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  {stat.prefix}<CountUp end={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                </div>
                <div className="text-[10px] md:text-xs text-text-dark font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-brand-bg" id="services">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Our Services</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-primary">What We Offer</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = {
                Building2, Home: HomeIcon, Briefcase, CheckCircle, FileText
              }[service.icon === "Home" ? "Home" : service.icon] as any;
              
              return (
                <Reveal key={service.id} delay={index * 100}>
                  <ScrollFocusCard>
                    <motion.div 
                      initial="idle"
                      whileHover="hover"
                      whileTap="hover"
                      className="group relative h-[500px] rounded-3xl overflow-hidden shadow-2xl cursor-pointer"
                    >
                      <Image 
                        src={service.image || ""} 
                        alt={service.title} 
                        fill 
                        className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                        quality={95}
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                      
                      <motion.div
                        variants={{
                          idle: { opacity: 1, y: 0 },
                          hover: { opacity: 0, y: -20 }
                        }}
                        transition={CINEMATIC_TRANSITION}
                        className="absolute bottom-10 left-10 right-10 z-10"
                      >
                        <div className="bg-accent p-3 rounded-2xl shadow-lg w-fit mb-4">
                          <Icon className="text-white" size={24} />
                        </div>
                        <h4 className="text-2xl font-bold text-white tracking-tight">{service.title}</h4>
                      </motion.div>

                      <motion.div
                        variants={{
                          idle: { y: "100%" },
                          hover: { y: 0 }
                        }}
                        transition={CINEMATIC_TRANSITION}
                        className="absolute inset-0 bg-primary/95 backdrop-blur-xl p-10 flex flex-col justify-center text-center z-20"
                      >
                        <div className="flex flex-col items-center">
                          <div className="bg-accent p-4 rounded-3xl shadow-xl mb-6">
                            <Icon className="text-white" size={32} />
                          </div>
                          <h4 className="text-2xl font-bold text-white mb-4 tracking-tight">{service.title}</h4>
                          <p className="text-white/80 leading-relaxed mb-8 text-sm max-w-xs">
                            {service.description}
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

      {/* About Section */}
      <section className="py-24 bg-white overflow-hidden relative" id="about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-heavy">
                <Image 
                  src="/images/FB_IMG_1781704062053.jpg" 
                  alt="EXODUZ Luxury Construction" 
                  fill 
                  className="object-cover"
                />
              </div>
            </Reveal>
            
            <div className="flex flex-col">
              <Reveal delay={200}>
                <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">About Exoduz</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">Building Legacies Across Lagos</h3>
                <p className="text-text-dark/70 text-lg mb-6 leading-relaxed">
                  EXODUZ CIVIL CONSTRUCTION NG.LTD. is a premier luxury residential and commercial construction company based in Lagos, Nigeria. With over 10 years of experience and 50+ projects delivered in Wonder Court and beyond, we've built a reputation for excellence, quality, and attention to detail.
                </p>
                <p className="text-text-dark/70 text-lg mb-6 leading-relaxed">
                  From foundation to finishing, we bring your dream home to life. Our team of experienced professionals ensures every project meets the highest standards of luxury and durability.
                </p>
                <p className="text-text-dark/70 text-lg mb-8 leading-relaxed">
                  Trusted by high-net-worth clients across Lagos, we don't just build homes – we build legacies.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/about" className="btn-gold text-center">
                    Learn More About Us
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section (Where We Build) */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Trust & Reach</h2>
              <h3 className="text-3xl md:text-5xl font-bold">Where We Build</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-accent/20">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.72855146141!2d3.3792!3d6.5244!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMzEnMjcuOCJOIDPCsDIyJzQ1LjEiRQ!5e0!3m2!1sen!2sng!4v1700000000000!5m2!1sen!2sng" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </Reveal>
            
            <div className="space-y-8">
              <Reveal delay={200}>
                <h4 className="text-2xl font-bold text-accent mb-6">Our Prime Locations</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["Wonder Court", "Lekki", "Ikoyi", "Banana Island", "Victoria Island"].map((estate, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-white/5 p-4 rounded-xl border border-white/10">
                      <MapPin className="text-accent" size={20} />
                      <span className="font-bold">{estate}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-10">
                  <a href="https://wa.link/zsheho" target="_blank" rel="noopener noreferrer" className="btn-gold inline-flex items-center">
                    Schedule a Site Visit <ArrowRight size={20} className="ml-2" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-24 bg-white" id="projects">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Portfolio</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-primary">Featured Projects</h3>
            </Reveal>
            <Reveal delay={200}>
              <Link href="/projects" className="text-primary font-bold inline-flex items-center group">
                See All Projects <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={300}>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-12">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={cn(
                    "px-6 py-2 rounded-full text-xs font-bold transition-all duration-300",
                    activeFilter === category
                      ? "bg-accent text-white shadow-lg"
                      : "bg-brand-bg text-primary hover:bg-primary/5"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </Reveal>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 100}>
                <ScrollFocusCard>
                  <Link href={`/projects/${project.id}`} className="block">
                    <motion.div 
                      initial="idle"
                      whileHover="hover"
                      whileTap="hover"
                      className="relative h-96 rounded-3xl overflow-hidden mb-6 shadow-soft transition-all cursor-pointer bg-primary"
                    >
                      <Image
                        src={project.image}
                        alt={project.name}
                        fill
                        className="object-cover transition-transform duration-[2000ms] group-hover:scale-110"
                      />
                      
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

                      <motion.div 
                        variants={{
                          idle: { y: "100%" },
                          hover: { y: 0 }
                        }}
                        transition={CINEMATIC_TRANSITION}
                        className="absolute inset-0 bg-gradient-to-t from-primary via-primary/95 to-primary/40 flex flex-col justify-end p-10 z-20 backdrop-blur-[2px]"
                      >
                        <span className="text-accent font-bold text-xs uppercase tracking-widest mb-2 block">{project.category}</span>
                        <p className="text-white text-2xl font-bold mb-4">{project.name}</p>
                        <div className="flex items-center text-white/80 text-sm mb-6">
                          <MapPin size={16} className="mr-2 text-accent" />
                          {project.location}
                        </div>
                        <div className="w-fit bg-accent text-white px-8 py-2.5 rounded-full font-bold text-sm shadow-xl">
                          View Project
                        </div>
                      </motion.div>
                    </motion.div>
                    <h4 className="text-xl font-bold text-primary mb-1">{project.name}</h4>
                    <p className="text-text-dark/60 text-sm flex items-center">
                      <span className="w-2 h-2 bg-accent rounded-full mr-2"></span>
                      {project.location}
                    </p>
                  </Link>
                </ScrollFocusCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Client Trust</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-primary">Testimonials</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {testimonials.map((t, index) => (
              <Reveal key={t.id} delay={index * 200}>
                <div className="bg-white p-10 rounded-2xl shadow-soft relative border border-accent/10">
                  <Quote className="absolute top-6 right-8 text-accent/20" size={60} />
                  <p className="text-text-dark/80 text-lg italic mb-8 leading-relaxed relative z-10">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4 border-2 border-accent">
                      <Image src={t.image} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{t.name}</h4>
                      <p className="text-sm text-text-dark/60">{t.role}, {t.company}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
