export interface GymImage {
  src: string;
  alt: string;
}

export interface GymHighlight {
  title: string;
  desc: string;
  imageIndex: number;
}

export interface Gym {
  id: string;
  name: string;
  area: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  hours: string;
  is24h: boolean;
  priceRange: string;
  tags: string[];
  images: GymImage[];
  equipment: string[];
  highlights: GymHighlight[];
  naverUrl: string;
  isDemo: boolean;
}
