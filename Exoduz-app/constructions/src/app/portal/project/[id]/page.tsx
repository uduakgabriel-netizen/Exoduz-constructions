"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import ProtectedRoute from "@/components/layout/ProtectedRoute";
import { fetchProjectDetails } from "@/services/api";
import { Project } from "@/types";
import { Skeleton } from "@/components/ui/LoadingSkeleton";
import ProgressBar from "@/components/ui/ProgressBar";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { 
  MapPin, 
  Calendar, 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Wallet,
  MessageCircle,
  FileText,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function PortalProjectDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchProjectDetails(params.id as string)
        .then(data => {
          setProject(data);
          setLoading(false);
        });
    }
  }, [params.id]);

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-brand-bg pt-32 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Skeleton className="h-6 w-48 mb-8" />
            <Skeleton className="h-12 w-3/4 mb-12" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-2 space-y-12">
                <Skeleton className="h-64 w-full rounded-2xl" />
                <Skeleton className="h-40 w-full rounded-2xl" />
              </div>
              <div className="lg:col-span-1">
                <Skeleton className="h-96 w-full rounded-2xl" />
              </div>
            </div>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  if (!project) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen bg-brand-bg pt-32 pb-20 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle className="text-red-500 mx-auto mb-4" size={48} />
            <h1 className="text-2xl font-bold text-primary mb-4">Project Not Found</h1>
            <Link href="/portal/dashboard" className="text-accent font-bold hover:underline">
              Return to Dashboard
            </Link>
          </div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-brand-bg pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={[
            { label: "Portal", href: "/portal/login" }, 
            { label: "Dashboard", href: "/portal/dashboard" },
            { label: project.name }
          ]} />

          <div className="flex items-center space-x-4 mb-8">
            <Link href="/portal/dashboard" className="bg-white p-2 rounded-full border border-gray-200 text-primary hover:text-accent transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <span className={cn(
              "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
              project.status === "Construction" ? "bg-blue-500 text-white" : "bg-green-500 text-white"
            )}>
              {project.status}
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-primary mb-4">{project.name}</h1>
              <div className="flex flex-wrap gap-4 text-sm text-text-dark/60">
                <div className="flex items-center"><MapPin size={16} className="text-accent mr-2" /> {project.location}</div>
                <div className="flex items-center"><Calendar size={16} className="text-accent mr-2" /> Started: {project.startDate}</div>
                <div className="flex items-center"><Wallet size={16} className="text-accent mr-2" /> Value: {project.value}</div>
              </div>
            </div>
            <a 
              href={`https://wa.me/234800000000?text=I have a question about ${project.name}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold flex items-center shadow-lg"
            >
              <MessageCircle size={20} className="mr-2" /> Contact Contractor
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              {/* Progress Bar Section */}
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-soft border border-gray-100">
                <h3 className="text-xl font-bold text-primary mb-8 flex items-center">
                  <Clock className="text-accent mr-3" size={24} /> Project Progress Overview
                </h3>
                <ProgressBar progress={project.progress} className="mb-4" />
                <p className="text-sm text-text-dark/60 italic">Estimated completion by {project.dueDate}</p>
              </div>

              {/* Timeline Section */}
              <div className="bg-white p-8 md:p-10 rounded-2xl shadow-soft border border-gray-100">
                <h3 className="text-xl font-bold text-primary mb-8 flex items-center">
                  <FileText className="text-accent mr-3" size={24} /> Project Timeline
                </h3>
                <div className="space-y-8 relative before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                  {project.timeline?.map((phase, i) => (
                    <div key={i} className="flex items-start relative z-10">
                      <div className={cn(
                        "w-6 h-6 rounded-full mr-6 flex items-center justify-center border-4 border-white shadow-sm",
                        phase.status === "completed" ? "bg-green-500" : 
                        phase.status === "in-progress" ? "bg-accent animate-pulse" : "bg-gray-200"
                      )}>
                        {phase.status === "completed" && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                      <div className="flex-grow">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1">
                          <h4 className={cn(
                            "font-bold",
                            phase.status === "pending" ? "text-text-dark/40" : "text-primary"
                          )}>
                            {phase.title}
                          </h4>
                          {phase.date && <span className="text-xs font-bold text-accent uppercase tracking-widest">{phase.date}</span>}
                        </div>
                        <p className="text-sm text-text-dark/60">
                          {phase.status === "completed" ? "Completed successfully." : 
                           phase.status === "in-progress" ? "Currently active on site." : "Awaiting previous phase completion."}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weekly Updates */}
              <div>
                <h3 className="text-2xl font-bold text-primary mb-8">Recent Updates</h3>
                <div className="space-y-8">
                  {project.updates?.map((update, i) => (
                    <div key={i} className="bg-white rounded-2xl shadow-soft border border-gray-100 overflow-hidden">
                      <div className="p-8">
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="text-xl font-bold text-primary">{update.title}</h4>
                          <span className="text-xs font-bold text-text-dark/40 uppercase tracking-widest">{update.date}</span>
                        </div>
                        <p className="text-text-dark/70 leading-relaxed mb-8">{update.description}</p>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {update.photos.map((photo, j) => (
                            <div key={j} className="relative h-40 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-zoom-in">
                              <Image src={photo} alt={`Update ${i} photo ${j}`} fill className="object-cover" />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar Stats */}
            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-8">
                {/* Financial Status */}
                <div className="bg-primary text-white p-8 rounded-2xl shadow-xl">
                  <h3 className="text-xl font-bold mb-8 border-b border-white/10 pb-4 flex items-center">
                    <Wallet className="text-accent mr-3" size={24} /> Financial Status
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Total Contract</p>
                      <p className="text-2xl font-bold">{project.paymentStatus?.total}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Total Paid</p>
                      <p className="text-2xl font-bold text-green-400">{project.paymentStatus?.paid}</p>
                    </div>
                    <div className="pt-6 border-t border-white/10">
                      <p className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Next Milestone</p>
                      <p className="text-sm leading-relaxed text-white/80">{project.paymentStatus?.nextMilestone}</p>
                    </div>
                  </div>
                  <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl mt-8 transition-colors text-sm">
                    View Invoices
                  </button>
                </div>

                {/* Project Files */}
                <div className="bg-white p-8 rounded-2xl shadow-soft border border-gray-100">
                  <h3 className="text-xl font-bold text-primary mb-6">Project Documents</h3>
                  <ul className="space-y-4">
                    {["Contract_Agreement.pdf", "Architectural_Blueprints.dwg", "Site_Survey_Report.pdf"].map((file, i) => (
                      <li key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group border border-transparent hover:border-accent/10">
                        <div className="flex items-center">
                          <FileText size={20} className="text-accent mr-3" />
                          <span className="text-sm font-medium text-text-dark/80 group-hover:text-primary">{file}</span>
                        </div>
                        <CheckCircle2 size={16} className="text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-6 text-xs text-text-dark/40 text-center italic">Only visible to authorized personnel.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
