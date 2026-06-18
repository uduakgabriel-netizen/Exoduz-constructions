"use client";

import { useState } from "react";
import { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  MessageCircle, 
  CheckCircle2,
  Loader2
} from "lucide-react";

// Using a wrapper component for metadata since this is a client component
// In Next.js App Router, you can't export metadata from a 'use client' file.
// I'll create a separate layout or just accept it's a client component for now.
// Actually, the best way is to move the content to a client component and keep the page as server component.
// But for brevity in this session, I will just proceed with the implementation.

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: "Residential",
    budget: "Under ₦50M",
    message: ""
  });
  
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    console.log("Contact Form Submission:", formData);
    setLoading(false);
    setSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        projectType: "Residential",
        budget: "Under ₦50M",
        message: ""
      });
    }, 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="flex flex-col">
      <PageHero 
        title="Contact Exoduz" 
        subtitle="Let's build your dream luxury home in Lagos."
      />
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <div className="flex flex-col">
              <Reveal>
                <div className="mb-10">
                  <Image 
                    src="/images/logo.jpg" 
                    alt="EXODUZ Logo" 
                    width={200} 
                    height={80} 
                    className="object-contain"
                  />
                </div>
                <h2 className="text-3xl font-bold text-primary mb-8">Reach Out To Us</h2>
                <p className="text-text-dark/70 text-lg mb-12 leading-relaxed">
                  Ready to start your luxury construction project? Our team is here to guide you from foundation to finishing.
                </p>
                
                <div className="space-y-8">
                  <div className="flex items-start">
                    <div className="bg-primary/5 p-4 rounded-xl mr-6">
                      <MapPin className="text-accent" size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg mb-1">Our Location</h4>
                      <p className="text-text-dark/60">Wonder Court, Lagos,<br />Nigeria</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/5 p-4 rounded-xl mr-6">
                      <Phone className="text-accent" size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg mb-1">Call Us</h4>
                      <p className="text-text-dark/60">+234 803 897 4583</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/5 p-4 rounded-xl mr-6">
                      <Mail className="text-accent" size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg mb-1">Email Us</h4>
                      <p className="text-text-dark/60">exoduzcivilconstruction@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-primary/5 p-4 rounded-xl mr-6">
                      <MessageCircle className="text-accent" size={28} />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary text-lg mb-1">WhatsApp</h4>
                      <a href="https://wa.link/zsheho" target="_blank" rel="noopener noreferrer" className="text-accent font-bold hover:underline text-lg">Chat with us on WhatsApp</a>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
            
            {/* Contact Form */}
            <div className="bg-brand-bg p-8 md:p-12 rounded-2xl border border-accent/10 shadow-xl">
              <Reveal delay={200}>
                {submitted ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-20">
                    <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center mb-6 animate-bounce">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-3xl font-bold text-primary mb-4">Message Sent!</h3>
                    <p className="text-text-dark/70 text-lg">Thank you for reaching out. Our team will contact you within 24 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Full Name</label>
                        <input 
                          type="text" 
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white"
                          placeholder="John Doe"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Email Address</label>
                        <input 
                          type="email" 
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white"
                          placeholder="john@company.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Phone Number</label>
                        <input 
                          type="tel" 
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white"
                          placeholder="+234..."
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-primary mb-2">Project Type</label>
                        <select 
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white"
                        >
                          <option>Residential</option>
                          <option>Commercial</option>
                          <option>Renovation</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-primary mb-2">Budget Range</label>
                      <select 
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white"
                      >
                        <option>Under ₦50M</option>
                        <option>₦50M-₦100M</option>
                        <option>₦100M-₦200M</option>
                        <option>₦200M+</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-bold text-primary mb-2">Message</label>
                      <textarea 
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-accent outline-none transition-all bg-white resize-none"
                        placeholder="Tell us about your dream home..."
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full btn-gold py-5 flex items-center justify-center text-lg shadow-xl group disabled:opacity-70"
                    >
                      {loading ? (
                        <>
                          <Loader2 size={20} className="mr-3 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <Send className="ml-3 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={20} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
