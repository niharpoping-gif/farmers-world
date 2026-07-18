export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'tools' | 'irrigation' | 'inputs' | 'machinery';
  iconName: string;
  specifications: string[];
  badge?: string;
}

export interface TickerItem {
  id: string;
  text: string;
}

export interface TrustPoint {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface AudienceSegment {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  audienceType: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StepItem {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
}
