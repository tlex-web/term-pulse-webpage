export interface Feature {
  title: string;
  description: string;
  icon: string; // lucide-react icon name (e.g., "BarChart3", "Calendar", "Timer")
}

export interface HowItWorksStep {
  number: number;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
}

export interface NavItem {
  label: string;
  href: string; // anchor link (e.g., "#features")
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SocialProofItem {
  label: string;
  value: string;
}

export interface FormFieldOption {
  label: string;
  value: string;
}
