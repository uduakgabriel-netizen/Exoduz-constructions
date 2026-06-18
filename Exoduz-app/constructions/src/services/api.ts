import { Project } from "@/types";
import { clientProjects } from "@/data/clientMockData";

export const fetchClientProjects = async (email: string): Promise<Project[]> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return clientProjects.filter(p => p.client === email);
};

export const fetchProjectDetails = async (projectId: string): Promise<Project | null> => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));
  const project = clientProjects.find(p => p.id === projectId);
  return project || null;
};
