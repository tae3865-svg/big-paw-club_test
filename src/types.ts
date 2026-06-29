export interface Booking {
  id: string;
  guardianName: string;
  guardianPhone: string;
  dogName: string;
  dogBreed: string;
  dogAge: number;
  dogGender: "male" | "female";
  isNeutered: boolean;
  dogWeight: number;
  serviceType: "kindergarten" | "hotel" | "counseling";
  bookingDate: string;
  bookingTime: string;
  notes: string;
  createdAt: string;
  status: "pending" | "confirmed";
}

export interface GalleryItem {
  id: string;
  title: string;
  type: "image" | "video";
  category: "rooftop" | "indoor" | "hotel" | "training";
  url: string;
  breed?: string;
  isEmbed?: boolean;
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  description: string;
  specialty: string;
  imageUrl: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
