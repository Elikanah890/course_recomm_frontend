export interface StudentData {
  level: 'form_six' | 'form_four';
  subjects_combination?: string;
  total_points?: number;
  form_four_passes?: number;
  subjects_grades?: Record<string, string>;
  preferred_region?: string;
  budget_range?: string;
  goal: 'bachelor' | 'diploma';
  language: 'english' | 'swahili';
  free_text?: string;
}

export interface Recommendation {
  id: string;
  program_name: string;
  duration: string;
  campus: string;
  tuition: string;
  career_path: string;
  description: string;
  university_link: string;
  university_name: string;
}

export interface ChatMessage {
  id: string;
  type: 'bot' | 'user';
  content: string;
  timestamp: Date;
}