"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { getUser } from "@/lib/auth";
import { fetchClientProjects } from "@/services/api";
import { Project, User } from "@/types";
import { ProjectCardSkeleton } from "@/components/ui/LoadingSkeleton";
import { cn } from "@/lib/utils";
import ProgressBar from "@/components/ui/ProgressBar";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  Building2, 
  MapPin, 
  Calendar, 
  ArrowRight, 
  LayoutDashboard,
  CheckCircle,
  Briefcase,
  Wallet
} from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const currUser = getUser();
    setUser(currUser);

    if (currUser) {
      fetchClientProjects(currUser.email)
        .then(data => {
          setProjects(data);
          setLoading(false);
        })
        .catch(err => {
          setError("Failed to load projects. Please try again.");
          setLoading(false);
        });
    }
  }, []);

  const activeProjectsCount = projects.filter(p => p.status !== "Completed").length;
  const completedProjectsCount = projects.filter(p => p.status === "Completed").length;
  const totalValue = projects.reduce((acc, p) => acc + (parseFloat(p.value.replace(/[^0-9.]/g, '')) || 0), 0);

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-brand-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[{ label: "Portal", href: "/portal/login" }, { label: "Dashboard" }]} />
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-primary mb-2">
                Welcome back, <span className="text-accent">{user?.company || "Client"}</span>
              </h1>
              <p className="text-text-dark/60">Monitor your active projects and track construction progress.</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg border border-gray-200 text-sm font-medium text-primary shadow-sm flex items-center">
              <Calendar size={16} className="text-accent mr-2" />
              {new Date().toLocaleDateString('en-NG', { day: 'numeric', month: 'long', year: 'numeric' })}
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="glass-card p-6 border border-white/20 flex items-center shadow-lg">
              <div className="bg-primary/10 p-4 rounded-xl mr-5">
                <Briefcase className="text-primary" size={28} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-text-dark/60 uppercase tracking-widest mb-1">Active Projects</p>
                <p className="text-3xl font-bold text-primary">{activeProjectsCount}</p>
              </div>
            </div>
            <div className="glass-card p-6 border border-white/20 flex items-center shadow-lg">
              <div className="bg-green-500/10 p-4 rounded-xl mr-5">
                <CheckCircle className="text-green-600" size={28} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-text-dark/60 uppercase tracking-widest mb-1">Completed</p>
                <p className="text-3xl font-bold text-primary">{completedProjectsCount}</p>
              </div>
            </div>
            <div className="glass-card p-6 border border-white/20 flex items-center shadow-lg">
              <div className="bg-accent/10 p-4 rounded-xl mr-5">
                <Wallet className="text-accent" size={28} />
              </div>
              <div>
                <p className="text-[10px] font-bold text-text-dark/60 uppercase tracking-widest mb-1">Total Value</p>
                <p className="text-3xl font-bold text-primary">₦{totalValue.toFixed(1)}B</p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-primary mb-8 flex items-center">
            <LayoutDashboard className="text-accent mr-3" size={24} />
            My Projects
          </h2>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
              <ProjectCardSkeleton />
            </div>
          ) : error ? (
            <div className="glass-card p-20 border border-dashed border-red-200 text-center">
              <p className="text-red-500 font-medium">{error}</p>
              <button onClick={() => window.location.reload()} className="mt-4 text-accent font-bold hover:underline">
                Try Refreshing
              </button>
            </div>
          ) : projects.length === 0 ? (
            <div className="glass-card p-20 border border-dashed border-gray-200 text-center">
              <Building2 className="mx-auto text-gray-200 mb-6" size={64} />
              <h3 className="text-xl font-bold text-primary mb-2">No projects assigned yet</h3>
              <p className="text-text-dark/60 max-w-md mx-auto">
                Your projects will appear here once they are assigned by the EXODUZ administrator.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project) => (
                <div key={project.id} className="card-premium group overflow-hidden bg-white/50 backdrop-blur-sm border-white/40">
                  <div className="relative h-48 overflow-hidden">
                    <Image src={project.image} alt={project.name} fill className="object-cover transition-transform group-hover:scale-105" />
                    <div className="absolute top-4 right-4">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm backdrop-blur-md",
                        project.status === "Construction" ? "bg-primary/90 text-white" :
                        project.status === "Planning" ? "bg-accent/90 text-white" :
                        project.status === "Finishing" ? "bg-purple-600/90 text-white" :
                        "bg-green-600/90 text-white"
                      )}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-text-dark/60 text-sm flex items-center mb-6">
                      <MapPin size={14} className="mr-2 text-accent" />
                      {project.location}
                    </p>
                    
                    <ProgressBar progress={project.progress} className="mb-8" />
                    
                    <div className="flex items-center justify-between text-[10px] font-bold text-text-dark/40 uppercase tracking-widest mb-6">
                      <span>Due Date</span>
                      <span className="text-primary">{project.dueDate}</span>
                    </div>

                    <Link 
                      href={`/portal/project/${project.id}`}
                      className="w-full btn-gold py-3 flex items-center justify-center group/btn text-sm"
                    >
                      View Details
                      <ArrowRight size={18} className="ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
