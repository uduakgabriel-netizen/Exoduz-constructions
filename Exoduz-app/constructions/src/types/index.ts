export interface User {
  id: string;
  name: string;
  email: string;
  company: string;
  role: 'client' | 'admin';
}

export interface Project {
  id: string;
  name: string;
  category: string;
  value: string;
  location: string;
  image: string;
  status: 'Planning' | 'Construction' | 'Finishing' | 'Completed';
  progress: number;
  dueDate: string;
  client: string;
  startDate?: string;
  completionDate?: string;
  scope?: string;
  challenges?: string;
  gallery?: string[];
  timeline?: ProjectPhase[];
  updates?: ProjectUpdate[];
  paymentStatus?: {
    paid: string;
    total: string;
    nextMilestone: string;
  };
}

export interface ProjectPhase {
  title: string;
  status: 'completed' | 'in-progress' | 'pending';
  date?: string;
}

export interface ProjectUpdate {
  title: string;
  date: string;
  description: string;
  photos: string[];
}
