export type NavSection = 'home' | 'needs' | 'funds' | 'ai';

export type NeedCategory = 'all' | 'water' | 'roads' | 'drains' | 'solar' | 'urgent';

export type PriorityStatus = 'Urgent' | 'Delayed' | 'Needs Care' | 'Good' | 'In Progress' | 'Resolved';

export interface BlockSummary {
  id: string;
  name: string;
  totalVillages: number;
  urgentVillages: number;
  delayedWorks: number;
  fundsReadyCr: number;
  topNeeds: {
    water: number;
    roads: number;
    drains: number;
  };
}

export interface PriorityAction {
  id: string;
  block: string;
  panchayat: string;
  title: string;
  description: string;
  category: 'water' | 'roads' | 'drains' | 'solar';
  status: PriorityStatus;
  gapPercent: number;
  estimatedCostLakhs: number;
  residentsAffected: number;
  impactScore: number;
  scheme: string;
  assignedEngineer?: string;
  updatedAt: string;
}

export interface VillageNeedRecord {
  id: string;
  panchayat: string;
  block: string;
  category: 'water' | 'roads' | 'drains' | 'solar';
  issueSummary: string;
  status: 'Urgent' | 'Needs Care' | 'Good';
  gapPercent: number;
  impactScore: number;
  fundsNeededLakhs: number;
  residentsAffected: number;
  recommendedScheme: string;
  fundStatus: 'Apply Fund' | 'Funding Review' | 'Sanctioned';
}

export interface GovtScheme {
  id: string;
  name: string;
  shortCode: string;
  category: 'Water' | 'Roads' | 'Drainage & Sanitation' | 'Rural Infrastructure';
  totalAllocatedCr: number;
  utilizedCr: number;
  fundedPercent: number;
  statusLabel: string;
  activeProjects: number;
  pendingApplications: number;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  highlights?: { label: string; value: string; tone?: 'blue' | 'red' | 'amber' | 'green' }[];
}
