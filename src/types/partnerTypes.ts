// src/types/partnerTypes.ts
export interface Partner {
  id: string;
  name: string;
  logo: string; // Path to the image
}

export interface PartnersProps {
  partners: Partner[];
  title?: string;
  subtitle?: string;
}