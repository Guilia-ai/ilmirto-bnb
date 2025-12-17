export type SectionId = 'welcome' | 'wifi' | 'house' | 'transport' | 'local' | 'emergency';

export interface ContentBlock {
  id: string;
  type: 'text' | 'key-value' | 'list' | 'wifi-card';
  label?: string; // For headers or key labels
  value: string; // The main text content
  hidden?: boolean;
}

export interface SectionData {
  id: SectionId;
  title: string;
  subtitle: string;
  iconName: string;
  blocks: ContentBlock[];
}

export interface AppData {
  propertyName: string;
  logoUrl?: string;
  sections: Record<SectionId, SectionData>;
}