export interface PropertyDetails {
  address: string;
  mlsNumber: string;
  listPrice: string;
  bedrooms: number;
  bathrooms: number;
  squareFootage: string;
  lotSize: string;
  yearBuilt: string;
}

export interface FormSubmission {
  name: string;
  email: string;
  phone?: string;
  hasAgent: boolean;
  agentName?: string;
  hearAbout: string;
  isHomeowner: boolean;
  needToSell?: boolean;
  wantValuation?: boolean;
  timeline: string;
  comments?: string;
  sendListings: boolean;
  scheduleTour: boolean;
  submittedAt: Date;
}

export interface SoldProperty {
  address: string;
  soldPrice: string;
  originalPrice: string;
  beds: number;
  baths: number;
  sqft: string;
  lotSize: string;
  yearBuilt: string;
  soldDate: string;
  features: string[];
}