export interface Route {
  id: number;
  slug: string;
  from_city: string;
  to_city: string;
  distance_km: number;
  duration_min: number;
  is_active: boolean;
}

export interface Fare {
  id: number;
  route_id: number;
  vehicle_type: "SEDAN" | "MUV" | "TEMPO";
  base_fare: number;
  per_km_rate: number;
  return_discount_pct: number;
}

export interface Vehicle {
  id: number;
  name: string;
  type: "SEDAN" | "MUV" | "TEMPO";
  seats: number;
  ac: boolean;
  features: string[];
  photos: string[];
  is_active: boolean;
}

export interface Testimonial {
  id: string;
  author: string;
  author_url: string;
  profile_photo_url: string;
  rating: number;
  body: string;
  route_id: string | null;
  relative_time: string;
  is_shown: boolean;
  created_at: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  body_md: string;
  meta_description: string;
  published_at: string;
}

export interface Inquiry {
  name: string;
  phone: string;
  email: string;
  pickup_place: string;
  drop_place: string;
  nature_of_trip: string;
  trip_details: string;
}

export interface ApiResponse<T> {
  data: T;
  error: string | null;
  message: string;
  status: number;
}
