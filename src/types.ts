export type ToyCategory =
  | 'Constructors'
  | 'Board Games'
  | 'Educational'
  | 'Dolls & Figures'
  | 'Vehicles & Transport'
  | 'Active & Outdoor'
  | 'Baby Toys';

export type TargetAgeGroup = '0-1' | '1-3' | '3-5' | '6-8' | '9-12';

export type ToyCondition = 'like_new' | 'good' | 'acceptable';

export type ToyStatus = 'active' | 'in_swap' | 'swapped' | 'archived';

export type MatchStatus =
  | 'suggested'
  | 'accepted_by_user1'
  | 'accepted_by_user2'
  | 'mutual_accepted'
  | 'declined'
  | 'completed';

export interface User {
  id: string;
  email: string;
  phone: string;
  full_name: string;
  avatar_url?: string;
  city: string;
  district?: string;
  child_age: number; // e.g. 3
  child_name?: string;
  rating_avg: number;
  deals_completed: number;
  created_at: string;
}

export interface Toy {
  id: string;
  user_id: string;
  title: string;
  category: ToyCategory;
  target_age_group: TargetAgeGroup;
  condition: ToyCondition;
  defects_description?: string;
  photos: string[];
  status: ToyStatus;
  created_at: string;
}

export interface Wishlist {
  id: string;
  user_id: string;
  desired_categories: ToyCategory[];
  desired_age_groups: TargetAgeGroup[];
  updated_at: string;
}

export interface Match {
  id: string;
  user_1_id: string;
  toy_1_id: string;
  user_2_id: string;
  toy_2_id: string;
  status: MatchStatus;
  created_at: string;
  matchScore?: number; // e.g. 98%
}

export interface Message {
  id: string;
  chat_id: string;
  sender_id: string;
  text: string;
  is_system_message?: boolean;
  created_at: string;
}

export interface Chat {
  id: string;
  match_id: string;
  user_1_id: string;
  user_2_id: string;
  status: 'active' | 'closed';
  created_at: string;
  is_completed?: boolean;
  confirmed_by_user1?: boolean;
  confirmed_by_user2?: boolean;
}

export interface Review {
  id: string;
  match_id: string;
  reviewer_id: string;
  reviewed_user_id: string;
  rating: number; // 1 to 5
  comment: string;
  tags?: string[];
  created_at: string;
}

export type AppScreen =
  | 'landing'
  | 'matches'
  | 'chat'
  | 'wishlist'
  | 'profile'
  | 'add_toy';
