import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { featuredProjects } from "@/data/mockData";
import { MapPin, Calendar, Building, Banknote, CheckCircle2, ArrowLeft } from "lucide-react";

// Full list including details
const allProjectDetails = [
  ...featuredProjects.map(p => ({
    ...p,
    startDate: "Jan 2023",
    completionDate: "Dec 2024",
    client: "National Infrastructure Agency",
    scope: "Design and construction of structural framework, mechanical and electrical systems, and interior finishing.",
    challenges: "The project required specialized foundation work due to the soil composition in the coastal region.",
    gallery: [
      "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1503387762-592dee58c160?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590674867585-81c0534b6130?q=80&w=2070&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
    ]
  })),
  {
    id: "uyo-hq",
    name: "Uyo Corporate HQ",
    category: "Commercial",
    value: "₦620M",
    location: "Uyo, Akwa Ibom",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
    startDate: "Mar 2022",
    completionDate: "Jun 2024",
    client: "Akwa Ibom State Govt",
    scope: "Full architectural design and construction of a 5-story smart office complex.",
    challenges: "Integration of smart building technologies with sustainable energy solutions.",
    gallery: [
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
    ]
  },
];

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const project = allProjectDetails.find(p => p.id === params.id) || allProjectDetails[0];
  return {
    title: project.name,
    description: `Details of the ${project.name} project in ${project.location} by EXODUZ CIVIL CONSTRUCTION NG.LTD.`,
  };
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = allProjectDetails.find(p => p.id === params.id) || allProjectDetails[0];

  return (
    <div className="flex flex-col">
      <PageHero 
        title={project.name} 
        subtitle={`${project.category} | ${project.location}`}
        backgroundImage={project.image}
      />
      
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/projects" className="inline-flex items-center text-accent font-bold mb-12 hover:translate-x-1 transition-transform">
            <ArrowLeft size={20} className="mr-2" /> Back to Projects
          </Link>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Project Details Content */}
            <div className="lg:col-span-2">
              <Reveal>
                <h2 className="text-3xl font-bold text-primary mb-8 border-b pb-4">Project Overview</h2>
                <div className="prose prose-lg max-w-none text-text-dark/70 mb-12">
                  <h3 className="text-xl font-bold text-primary mb-4">The Scope</h3>
                  <p className="mb-8 leading-relaxed">
                    {project.scope}
                  </p>
                  
                  <h3 className="text-xl font-bold text-primary mb-4">Challenges & Solutions</h3>
                  <p className="mb-8 leading-relaxed">
                    {project.challenges} We overcame these obstacles through innovative engineering techniques and rigorous project monitoring.
                  </p>
                </div>
              </Reveal>
              
              <Reveal delay={200}>
                <h2 className="text-3xl font-bold text-primary mb-8 border-b pb-4">Project Gallery</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.gallery.map((img, i) => (
                    <div key={i} className="relative h-64 rounded-xl overflow-hidden shadow-soft hover:shadow-heavy transition-all cursor-zoom-in">
                      <Image src={img} alt={`${project.name} view ${i+1}`} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            
            {/* Project Sidebar Info */}
            <div className="lg:col-span-1">
              <Reveal delay={400}>
                <div className="bg-brand-bg p-8 rounded-2xl sticky top-32 border border-accent/10 shadow-lg">
                  <h3 className="text-2xl font-bold text-primary mb-8 border-b border-primary/10 pb-4">Project Data</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <Building className="text-accent mt-1 mr-4 shrink-0" size={24} />
                      <div>
                        <p className="text-xs font-bold text-text-dark/40 uppercase tracking-widest mb-1">Client</p>
                        <p className="text-primary font-bold">{project.client}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Banknote className="text-accent mt-1 mr-4 shrink-0" size={24} />
                      <div>
                        <p className="text-xs font-bold text-text-dark/40 uppercase tracking-widest mb-1">Contract Value</p>
                        <p className="text-primary font-bold">{project.value}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <Calendar className="text-accent mt-1 mr-4 shrink-0" size={24} />
                      <div>
                        <p className="text-xs font-bold text-text-dark/40 uppercase tracking-widest mb-1">Duration</p>
                        <p className="text-primary font-bold">{project.startDate} — {project.completionDate}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <CheckCircle2 className="text-accent mt-1 mr-4 shrink-0" size={24} />
                      <div>
                        <p className="text-xs font-bold text-text-dark/40 uppercase tracking-widest mb-1">Status</p>
                        <p className="text-primary font-bold">Successfully Delivered</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-12">
                    <Link href="/contact" className="w-full btn-gold text-center block py-4 shadow-lg">
                      Start Your Project
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
