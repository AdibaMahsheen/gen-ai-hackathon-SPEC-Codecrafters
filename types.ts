
export type ProjectType = 'Residential' | 'Commercial' | 'Industrial' | 'Infrastructure';

export interface ProjectInputs {
  projectType: ProjectType;
  areaSize: number; // in sq ft
  budget: number; // in USD
  deadline: number; // in months
  location: string;
}

export interface CostBreakdown {
  category: string;
  amount: number;
  percentage: number;
}

export interface TimelinePhase {
  name: string;
  duration: number; // in weeks
  description: string;
}

export interface MaterialRequirement {
  item: string;
  quantity: string;
  unit: string;
}

export interface RiskAlert {
  type: 'Budget' | 'Timeline' | 'Safety' | 'Environmental';
  severity: 'Low' | 'Medium' | 'High';
  message: string;
  mitigation: string;
}

export interface ConstructionPlan {
  estimatedTotalCost: number;
  costBreakdown: CostBreakdown[];
  timelinePhases: TimelinePhase[];
  materials: MaterialRequirement[];
  risks: RiskAlert[];
  efficiencyScore: number;
  summary: string;
}
