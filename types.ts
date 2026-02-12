
export interface Diagnostic {
  domain: string;
  scale: string;
  constraintType: string;
  clarity: string;
}

export interface Framework {
  name: string;
  origin: string;
  whyItFits: string;
  applicationSteps: string[];
}

export interface ProblemAssessment {
  diagnostic: Diagnostic;
  frameworks: Framework[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
