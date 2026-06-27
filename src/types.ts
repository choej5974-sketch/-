export interface CollectedInfo {
  job: string;
  experience: string;
  post: string;
}

export interface InterviewQuestion {
  id: number;
  type: "직무" | "인성" | string;
  question: string;
  evaluationPoint: string;
  userAnswer?: string;
  aiFeedback?: string;
}

export interface InterviewReport {
  overallScore: number;
  readinessLevel: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  actionPlans: string[];
  metrics: {
    starStructure: number;
    jobCompetency: number;
    interpersonalStyle: number;
    quantitativeResult: number;
  };
}

export interface AttachedFile {
  name: string;
  size: string;
  content?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  currentStep?: number;
  collectedInfo?: CollectedInfo;
  questions?: InterviewQuestion[];
  timestamp: Date;
  attachedFile?: AttachedFile;
  attachedFiles?: AttachedFile[];
}
