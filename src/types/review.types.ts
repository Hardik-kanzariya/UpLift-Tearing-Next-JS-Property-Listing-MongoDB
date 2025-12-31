/* ================== REVIEW ================== */
export interface ReviewType {
  _id: string;
  propertyId: string;
  userId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface ReviewModalState {
  reviewOpen: boolean;
  selectedProperty: string | null;
  rating: number;
  comment: string;
}

export interface CreateReviewPayload {
  propertyId: string;
  rating: number;
  comment: string;
}

export interface CreateReviewResponse {
  success: boolean;
  data: ReviewType;
}

export interface UpdateReviewPayload {
  rating?: number;
  comment?: string;
}

export interface UpdateReviewResponse {
  success: boolean;
  data: ReviewType;
}

export interface DeleteReviewResponse {
  success: boolean;
  message: string;
}

export interface ReviewStatItem {
  averageRating: number;
  totalReviews: number;
}

export type ReviewStatsMap = Record<string, ReviewStatItem>;

export interface ReviewStatsResponse {
  success: boolean;
  data: ReviewStatsMap;
}

/* ================== FAVORITES ================== */
export type FavoriteType = string;

export interface FavoriteResponse {
  success: boolean;
  data: FavoriteType[];
}

export interface FavoriteActionResponse {
  success: boolean;
  message: string;
  data?: FavoriteType[];
}

/* ================= FEATURE CARD PROPS ================= */
export interface FeatureCardProps {
  title: string;
  desc: string;
  icon: string;
}