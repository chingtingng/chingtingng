export type City = "jeju" | "seoul";

export type Area =
  | "Hongdae"
  | "Hapjeong"
  | "Yeonnam-dong"
  | "Sinchon"
  | "Jeju City"
  | "Aewol"
  | "Seogwipo"
  | "Jungmun"
  | "Hallim";

export type AccommodationType =
  | "Hotel"
  | "Airbnb"
  | "Apartment"
  | "Guesthouse"
  | "Villa";

export type ParkingType = "Free" | "Paid" | "Street" | "None";

export type JejuDistanceTag =
  | "Near airport"
  | "Near west coast"
  | "Near south coast"
  | "Near major attractions";

export type SeoulWalkBand =
  | "<5 min walk"
  | "5–10 min"
  | "10–15 min"
  | "15+ min";

export interface Accommodation {
  id: string;
  name: string;
  city: City;
  area: Area;
  type: AccommodationType;
  image: string;
  imageAlt: string;
  nightlyPriceSgd: number;
  reviewScore: number;
  reviewCount: number;
  cleanliness: number;
  guests: number;
  bedrooms: number;
  bathrooms: number;
  beds: number;
  amenities: string[];
  whyItStandsOut: string;
  bestFor: string;
  checkIn: string;
  cancellation: string;
  modernInterior: boolean;
  foodNearby: boolean;
  /** Seoul: walking minutes to Hongdae Station */
  walkToHongdaeMin?: number;
  seoulWalkBand?: SeoulWalkBand;
  parking?: ParkingType;
  jejuDistanceTag?: JejuDistanceTag;
  /** Jeju: driving minutes from Jeju International Airport */
  driveFromAirportMin?: number;
  mapX: number; // 0–100 for stylized map
  mapY: number;
  scores: {
    cleanliness: number;
    location: number;
    value: number;
    space: number;
    reviews: number;
    bestChoice: number;
  };
  badges?: Array<"Best overall" | "Best value" | "Best for cleanliness" | "Best location">;
  recommended?: boolean;
  recommendationReason?: string;
}

export type SortOption =
  | "best-overall"
  | "cleanliness"
  | "price-asc"
  | "price-desc"
  | "distance-hongdae"
  | "review-score"
  | "parking"
  | "group-suitability";

export interface Filters {
  location: Area | "all";
  distance: string;
  price: string;
  type: AccommodationType | "all";
  cityTab: "all" | City;
  sort: SortOption;
}
