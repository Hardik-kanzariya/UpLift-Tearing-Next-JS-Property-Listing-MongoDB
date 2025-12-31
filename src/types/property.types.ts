

/* ================== PROPERTY ================== */
export interface PropertyType {
  favoritesCount: number;
  _id: string;
  title: string;
  address: string;
  price: number;
  profileImage?: string;
  isApproved: boolean;
  data?: string;
}

/* ================== PROVIDER PROPERTY ================== */
export interface ProviderPropertyType {
  _id: string;
  title: string;
  description: string;
  address: string;
  price: number;
  isApproved: boolean;
  lat?: string;
  long?: string;
  favoritesCount?: number;
  image?: File | string | null;
}

/* ================== PROPERTY FORMS ================== */
export interface NewPropertyForm {
  title: string;
  description: string;
  address: string;
  price: string;
  lat: string;
  long: string;
  image: File | null;
}

export interface EditPropertyForm {
  title: string;
  description: string;
  address: string;
  price: string;
  lat: string;
  long: string;
  image?: File | null;
}

/* ================== PROVIDER CONTEXT ================== */
export interface ProviderPropertyContextType {
  providerProperties: ProviderPropertyType[];

  fetchProviderFavoriteStats: () => Promise<void>;
  removeProperty: (id: string) => Promise<void>;

  editProperty: (
    id: string,
    data: {
      title: string;
      description: string;
      address: string;
      price: string;
      lat: string;
      long: string;
    },
    image?: File
  ) => Promise<void>;

  createProperty: (
    data: {
      title: string;
      description: string;
      address: string;
      price: string;
      lat: string;
      long: string;
    },
    image?: File
  ) => Promise<void>;

  loading: boolean;
}

/* ================== AVAILABILITY ================== */
export interface AvailabilitySlot {
  start: string;
  end: string;
}

export interface AvailabilityDay {
  day: string;
  enabled?: boolean;
  slots: AvailabilitySlot[];
}

/* ================ SORT ORDER =========================== */
export type SortOrder = "asc" | "desc";


