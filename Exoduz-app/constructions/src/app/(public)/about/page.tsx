"use client";

import { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { teamMembers } from "@/data/mockData";
import { ShieldCheck, Trophy, Users, CheckCircle2, Award, Briefcase, Globe, MapPin } from "lucide-react";
import { motion } from "framer-motion";

// Cinematic timing for slow, smooth rising motion
const CINEMATIC_TRANSITION = {
  duration: 1.2,
  ease: [0.16, 1, 0.3, 1]
} as const;

export default function AboutPage() {
  return (
    <div className="flex flex-col">
      <PageHero 
        title="About EXODUZ CIVIL" 
        subtitle="Building luxury residential and commercial legacies across Lagos since 2016."
      />
      
      {/* Story Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-heavy">
                <Image 
                  src="/images/FB_IMG_1781704059522.jpg" 
                  alt="EXODUZ Construction Team" 
                  fill 
                  className="object-cover"
                />
              </div>
            </Reveal>
            
            <div className="flex flex-col">
              <Reveal delay={200}>
                <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Our Story</h2>
                <h3 className="text-3xl md:text-4xl font-bold text-primary mb-6">Building Luxury Homes Across Lagos</h3>
                <p className="text-text-dark/70 text-lg mb-6 leading-relaxed">
                  EXODUZ CIVIL CONSTRUCTION NG.LTD. is a premier luxury residential and commercial construction company based in Lagos, Nigeria. With over 10 years of experience and 50+ projects delivered in Wonder Court and beyond, we've built a reputation for excellence, quality, and attention to detail.
                </p>
                <p className="text-text-dark/70 text-lg mb-8 leading-relaxed">
                  From foundation to finishing, we bring your dream home to life. Our team of experienced professionals ensures every project meets the highest standards of luxury and durability.
                </p>
                <p className="text-text-dark/70 text-lg mb-8 leading-relaxed">
                  Trusted by high-net-worth clients across Lagos, we don't just build homes – we build legacies.
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {[
                    "50+ Projects Delivered",
                    "10+ Years Experience",
                    "Luxury Residential Experts",
                    "Lagos Real Estate Leaders"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-3">
                      <CheckCircle2 className="text-accent" size={20} />
                      <span className="font-bold text-primary">{item}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Locations Section */}
      <section className="py-24 bg-brand-bg border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Where We Build</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-primary">Luxury Hubs in Lagos</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {["Wonder Court", "Lekki", "Ikoyi", "Banana Island", "Victoria Island"].map((estate, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="bg-white p-8 rounded-2xl shadow-soft text-center h-full flex flex-col items-center">
                  <div className="bg-primary/5 p-4 rounded-full mb-6">
                    <MapPin className="text-accent" size={32} />
                  </div>
                  <h4 className="font-bold text-primary mb-2">{estate}</h4>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Leadership</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-primary">Meet Our Experts</h3>
            </Reveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {teamMembers.map((member, i) => (
              <Reveal key={i} delay={i * 200}>
                <motion.div 
                  initial="idle"
                  whileHover="hover"
                  whileTap="hover"
                  className="group relative rounded-3xl overflow-hidden bg-white shadow-soft hover:shadow-heavy transition-all duration-500 h-[450px] cursor-pointer"
                >
                  <div className="relative h-full w-full overflow-hidden">
                    <Image 
                      src={member.image} 
                      alt={member.name} 
                      fill 
                      className="object-cover transform group-hover:scale-110 transition-transform duration-[2000ms]" 
                    />
                    
                    {/* Floating Name Base */}
                    <motion.div 
                      variants={{
                        idle: { opacity: 1, y: 0 },
                        hover: { opacity: 0, y: -20 }
                      }}
                      transition={CINEMATIC_TRANSITION}
                      className="absolute bottom-8 left-8 right-8 z-10"
                    >
                      <h4 className="text-2xl font-bold text-white mb-1">{member.name}</h4>
                      <p className="text-accent font-bold uppercase tracking-wider text-xs">{member.role}</p>
                    </motion.div>

                    {/* Rising Detail Overlay */}
                    <motion.div 
                      variants={{
                        idle: { y: "100%" },
                        hover: { y: 0 }
                      }}
                      transition={CINEMATIC_TRANSITION}
                      className="absolute inset-0 bg-primary/95 backdrop-blur-xl flex flex-col justify-center p-8 text-center z-20"
                    >
                      <div className="flex flex-col items-center">
                        <h4 className="text-2xl font-bold text-white mb-2 tracking-tight">{member.name}</h4>
                        <p className="text-accent font-bold mb-6 uppercase tracking-wider text-xs">{member.role}</p>
                        <p className="text-white/80 leading-relaxed text-sm max-w-[240px]">
                          {member.bio}
                        </p>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-24 bg-brand-bg overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Reveal>
              <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Our Partners</h2>
              <h3 className="text-3xl font-bold text-primary">Trusted by Industry Leaders</h3>
            </Reveal>
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {["NNPC", "Dangote", "Julius Berger", "Akwa Ibom State", "Shell"].map((partner, i) => (
              <Reveal key={i} delay={i * 100}>
                <span className="text-2xl md:text-3xl font-black text-primary/40 tracking-tighter">{partner}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
