import { Project } from "@/types";

export const clientProjects: Project[] = [
  {
    id: "nnpc-h-1",
    name: "NNPC Staff Housing Phase 1",
    category: "Residential",
    location: "Port Harcourt, Rivers",
    value: "₦2.1B",
    image: "https://images.unsplash.com/photo-1541888946425-d81bb19480c5?q=80&w=2070&auto=format&fit=crop",
    status: "Construction",
    progress: 65,
    dueDate: "Dec 2026",
    client: "client@exoduz.com",
    startDate: "Jan 2025",
    paymentStatus: {
      paid: "₦1.4B",
      total: "₦2.1B",
      nextMilestone: "₦350M (due at 75% completion)"
    },
    timeline: [
      { title: "Design & Planning", status: "completed", date: "Jan 2025" },
      { title: "Foundation Work", status: "completed", date: "Mar 2025" },
      { title: "Structural Framing", status: "in-progress", date: "Current" },
      { title: "Finishing & MEP", status: "pending" },
      { title: "Final Handover", status: "pending" }
    ],
    updates: [
      {
        title: "Structural Framework 60% Complete",
        date: "May 15, 2026",
        description: "The main structural framing for blocks A and B has been completed. Concrete pouring for the third floor is scheduled for next week.",
        photos: [
          "https://images.unsplash.com/photo-1503387762-592dee58c160?q=80&w=2070&auto=format&fit=crop",
          "https://images.unsplash.com/photo-1590674867585-81c0534b6130?q=80&w=2070&auto=format&fit=crop"
        ]
      },
      {
        title: "Foundation Inspection Successful",
        date: "March 10, 2025",
        description: "Government regulators have approved the foundation work for all 10 blocks. Proceeding to walling.",
        photos: [
          "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070&auto=format&fit=crop"
        ]
      }
    ]
  },
  {
    id: "nnpc-h-2",
    name: "Trinity Heights Tower",
    category: "Commercial",
    location: "Victoria Island, Lagos",
    value: "₦4.8B",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
    status: "Planning",
    progress: 15,
    dueDate: "Aug 2027",
    client: "client@exoduz.com",
    startDate: "May 2026",
    paymentStatus: {
      paid: "₦500M",
      total: "₦4.8B",
      nextMilestone: "₦1.2B (due at Foundation stage)"
    },
    timeline: [
      { title: "Project Inception", status: "completed", date: "May 2026" },
      { title: "Site Clearance", status: "in-progress", date: "Current" },
      { title: "Excavation", status: "pending" },
      { title: "Piling", status: "pending" }
    ],
    updates: [
      {
        title: "Site Preparation Started",
        date: "June 1, 2026",
        description: "Mobilization of equipment to the Victoria Island site is complete. Clearance of existing structures has commenced.",
        photos: [
          "https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?q=80&w=1997&auto=format&fit=crop"
        ]
      }
    ]
  }
];
