export type VehicleCategory = 'Auto' | 'SUV' | 'Pick-up';

export type VehicleStatus = 'disponible' | 'reservado' | 'vendido';

export type PriceMode = 'consultar' | 'monto' | 'anticipo';

export type CurrencyCode = 'USD' | 'ARS';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  version: string;
  category: VehicleCategory;
  year: number;
  km: number;
  priceMode: PriceMode;
  currency: CurrencyCode;
  priceAmount?: number;
  priceNote?: string;
  status: VehicleStatus;
  /** 1-based position in portada Destacados; null if not highlighted */
  featuredRank: number | null;
  transmission: 'Manual' | 'Automática';
  fuel: 'Nafta' | 'Diésel' | 'Híbrido' | 'Nafta / GNC';
  color: string;
  description: string;
  highlights: string[];
  images: string[];
  instagramPostUrl?: string;
  createdAt: string;
}

export interface DealershipConfig {
  whatsappNumber: string;
  whatsappDisplayPrimary: string;
  whatsappShortUrl: string;
  landlinePhone: string;
  landlineDisplay: string;
  address: string;
  city: string;
  hoursSchedule: string;
  servicesSummary: string;
  experienceNote: string;
  instagramUrl: string;
  instagramHandle: string;
}

export interface CatalogFilters {
  query: string;
  category: 'Todas' | VehicleCategory;
  brand: string;
  minYear: number;
  maxKm: number;
  hideSold: boolean;
}
