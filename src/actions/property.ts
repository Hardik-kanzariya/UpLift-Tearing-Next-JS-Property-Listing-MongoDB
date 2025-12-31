// "use server";

// import axiosApi from "@/lib/axios";
// import { AddPropertyType } from "@/validation/index";
// import { EP } from "@/lib/endpoints";

// import {
//   PropertyType,
//   ProviderPropertyType,
//   FavoriteType,
//   ReviewType,
//   CreateReviewPayload,
//   UpdateReviewPayload,
//   ReviewStatsMap,
// } from "@/type/index";

// /* ======================= GET ALL PROPERTIES =============================== */

// export const getAllProperties = async (
//   query: Record<string, any>
// ): Promise<PropertyType[] | null> => {
//   try {
//     const cleanQuery = Object.fromEntries(
//       Object.entries(query).filter(([_, v]) => v !== undefined && v !== "")
//     );

//     const qs = new URLSearchParams(cleanQuery).toString();

//     const res = await axiosApi.get(EP.properties.all + "?" + qs);
//     return res.data;
//   } catch (err) {
//     console.error("AXIOS ERROR:", err);
//     return null;
//   }
// };

// /* ========================= GET PROPERTY BY ID============================= */
// export const getPropertyById = async (id: string): Promise<PropertyType> => {
//   const res = await axiosApi.get(EP.properties.get(id));
//   return res.data;
// };

// /* ========================  ADD PROPERTY============================== */
// export const addProperty = async (
//   data: AddPropertyType,
//   file?: File
// ): Promise<PropertyType> => {
//   const form = new FormData();

//   Object.entries(data).forEach(([k, v]) => form.append(k, v));

//   if (file) form.append("profileImage", file);

//   const res = await axiosApi.post(EP.properties.add, form, {
//     headers: { "Content-Type": "multipart/form-data" },
//   });

//   return res.data;
// };

// /* ======================= UPDATE PROPERTY =============================== */
// export const updateProperty = async (
//   id: string,
//   formData: FormData
// ): Promise<PropertyType> => {
//   const res = await axiosApi.put(EP.properties.update(id), formData);
//   return res.data;
// };

// /* ===================== DELETE PROPERTY ================================= */
// export const deleteProperty = async (id: string): Promise<{ success: true }> => {
//   const res = await axiosApi.delete(EP.properties.delete(id));
//   return res.data;
// };

// /* ======================== GET MY PROPERTIES (OWNER) ============================== */
// export const getMyProperties = async (): Promise<ProviderPropertyType[]> => {
//   const res = await axiosApi.get(EP.properties.owner);
//   return res.data;
// };

// /* =========================== CHANGE VISIBILITY =========================== */
// export const changeVisibility = async (
//   id: string,
//   active: boolean
// ): Promise<any> => {
//   const res = await axiosApi.patch(EP.properties.visibility, { id, active });
//   return res.data;
// };

// /* ====================== APPROVE PROPERTY (ADMIN) ================================  */
   
// export const approveProperty = async (id: string): Promise<any> => {
//   const res = await axiosApi.put(EP.properties.approve(id));
//   return res.data;
// };

// /* ================== PROVIDER FAVORITES STATS ======================= */
// export const getProviderFavorites = async (): Promise<ProviderPropertyType[]> => {
//   try {
//     const res = await axiosApi.get(EP.properties.providerFavorites);
//     return res.data?.data || [];
//   } catch (err) {
//     console.error("Failed to fetch provider favorites:", err);
//     return [];
//   }
// };

// /* ======================== FAVORITES ============================== */
// export const addFavorite = async (
//   propertyId: string
// ): Promise<FavoriteType[] | null> => {
//   try {
//     const res = await axiosApi.post(EP.favorites.add, { propertyId });
//     return res.data?.data;
//   } catch (err) {
//     console.error("Failed to add favorite:", err);
//     return null;
//   }
// };

// export const getFavorites = async (): Promise<FavoriteType[]> => {
//   try {
//     const res = await axiosApi.get(EP.favorites.get);
//     return res.data?.data || [];
//   } catch (err) {
//     console.error("Failed to fetch favorites:", err);
//     return [];
//   }
// };

// export const removeFavorite = async (
//   propertyId: string
// ): Promise<FavoriteType[] | null> => {
//   try {
//     const res = await axiosApi.post(EP.favorites.remove, { propertyId });
//     return res.data?.data;
//   } catch (err) {
//     console.error("Failed to remove favorite:", err);
//     return null;
//   }
// };

// /* ========================== REVIEWS ============================ */
// export const createReview = async (
//   payload: CreateReviewPayload
// ): Promise<ReviewType | null> => {
//   try {
//     const res = await axiosApi.post(EP.reviews.create, payload);
//     return res.data?.data;
//   } catch (err) {
//     console.error("Failed to create review:", err);
//     return null;
//   }
// };

// export const getReviewsByProperty = async (
//   propertyId: string
// ): Promise<ReviewType[]> => {
//   try {
//     const res = await axiosApi.get(EP.reviews.getByProperty(propertyId));
//     return res.data?.data || [];
//   } catch (err) {
//     console.error("Failed to fetch reviews:", err);
//     return [];
//   }
// };

// export const getReviewStats = async (
//   propertyId: string
// ): Promise<ReviewStatsMap> => {
//   try {
//     const res = await axiosApi.get(EP.reviews.stats(propertyId));
//     return res.data?.data || {};
//   } catch (err) {
//     console.error("Failed to fetch review stats:", err);
//     return {};
//   }
// };

// export const updateReview = async (
//   reviewId: string,
//   payload: UpdateReviewPayload
// ): Promise<ReviewType | null> => {
//   try {
//     const res = await axiosApi.put(EP.reviews.update(reviewId), payload);
//     return res.data?.data;
//   } catch (err) {
//     console.error("Failed to update review:", err);
//     return null;
//   }
// };

// export const deleteReview = async (
//   reviewId: string
// ): Promise<{ success: boolean }> => {
//   try {
//     const res = await axiosApi.delete(EP.reviews.delete(reviewId));
//     return res.data;
//   } catch (err) {
//     console.error("Failed to delete review:", err);
//     return { success: false };
//   }
// };


"use server";

import axiosApi from "@/lib/axios";
import { AddPropertyType } from "@/validation/property.schema";
import { EP } from "@/config/endpoints";

import {
  PropertyType,
  ProviderPropertyType,
  AvailabilityDay,
} from "@/types/property.types";

import {  FavoriteType,
  ReviewType,
  CreateReviewPayload,
  UpdateReviewPayload,
  ReviewStatsMap, } from "@/types/review.types";

/* ======================= GET ALL PROPERTIES =============================== */

export const getAllProperties = async (
  query: Record<string, any>
): Promise<PropertyType[] | null> => {
  try {
    const cleanQuery = Object.fromEntries(
      Object.entries(query).filter(([_, v]) => v !== undefined && v !== "")
    );

    const qs = new URLSearchParams(cleanQuery).toString();

    const res = await axiosApi.get(EP.properties.all + "?" + qs);
    // console.log("res=======>", res);
    return res.data.data.properties;
  } catch (err) {
    console.error("AXIOS ERROR:", err);
    return null;
  }
};

/* ========================= GET PROPERTY BY ID============================= */
export const getPropertyById = async (id: string): Promise<PropertyType> => {
  const res = await axiosApi.get(EP.properties.get(id));
  return res.data;
};

/* ========================  ADD PROPERTY============================== */
export const addProperty = async (
  data: AddPropertyType,
  file?: File
): Promise<PropertyType> => {
  const form = new FormData();

  Object.entries(data).forEach(([k, v]) => form.append(k, v));

  if (file) form.append("profileImage", file);

  const res = await axiosApi.post(EP.properties.add, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return res.data;
};

/* ======================= UPDATE PROPERTY =============================== */
export const updateProperty = async (
id: string, formData: FormData, file: File | undefined): Promise<PropertyType> => {
  const res = await axiosApi.put(EP.properties.update(id), formData);
  return res.data;
};

/* ===================== DELETE PROPERTY ================================= */
export const deleteProperty = async (id: string): Promise<{ success: true }> => {
  const res = await axiosApi.delete(EP.properties.delete(id));
  return res.data;
};

/* ======================== GET MY PROPERTIES (OWNER) ============================== */
export const getMyProperties = async (): Promise<ProviderPropertyType[]> => {
  const res = await axiosApi.get(EP.properties.owner);
  return res.data;
};

/* =========================== CHANGE VISIBILITY =========================== */
export const changeVisibility = async (
  id: string,
  active: boolean
): Promise<any> => {
  const res = await axiosApi.patch(EP.properties.visibility, { id, active });
  return res.data;
};

/* ====================== APPROVE PROPERTY (ADMIN) ================================  */
   
export const approveProperty = async (id: string): Promise<any> => {
  const res = await axiosApi.put(EP.properties.approve(id));
  return res.data;
};

/* ================== PROVIDER FAVORITES STATS ======================= */
export const getProviderFavorites = async (): Promise<ProviderPropertyType[]> => {
  try {
    const res = await axiosApi.get(EP.properties.providerFavorites);
    return res.data?.data || [];
  } catch (err) {
    console.error("Failed to fetch provider favorites:", err);
    return [];
  }
};

/* ======================== FAVORITES ============================== */
export const addFavorite = async (
  propertyId: string
): Promise<FavoriteType[] | null> => {
  try {
    const res = await axiosApi.post(EP.favorites.add, { propertyId });
    return res.data?.data;
  } catch (err) {
    console.error("Failed to add favorite:", err);
    return null;
  }
};

export const getFavorites = async (): Promise<FavoriteType[]> => {
  try {
    const res = await axiosApi.get(EP.favorites.get);
    return res.data?.data || [];
  } catch (err) {
    console.error("Failed to fetch favorites:", err);
    return [];
  }
};

export const removeFavorite = async (
  propertyId: string
): Promise<FavoriteType[] | null> => {
  try {
    const res = await axiosApi.post(EP.favorites.remove, { propertyId });
    return res.data?.data;
  } catch (err) {
    console.error("Failed to remove favorite:", err);
    return null;
  }
};

/* ========================== REVIEWS ============================ */
export const createReview = async (
  payload: CreateReviewPayload
): Promise<ReviewType | null> => {
  try {
    const res = await axiosApi.post(EP.reviews.create, payload);
    return res.data?.data;
  } catch (err) {
    console.error("Failed to create review:", err);
    return null;
  }
};

export const getReviewsByProperty = async (
  propertyId: string
): Promise<ReviewType[]> => {
  try {
    const res = await axiosApi.get(EP.reviews.getByProperty(propertyId));
    return res.data?.data || [];
  } catch (err) {
    console.error("Failed to fetch reviews:", err);
    return [];
  }
};

export const getReviewStats = async (
  propertyId: string
): Promise<ReviewStatsMap> => {
  try {
    const res = await axiosApi.get(EP.reviews.stats(propertyId));
    return res.data?.data || {};
  } catch (err) {
    console.error("Failed to fetch review stats:", err);
    return {};
  }
};

export const updateReview = async (
  reviewId: string,
  payload: UpdateReviewPayload
): Promise<ReviewType | null> => {
  try {
    const res = await axiosApi.put(EP.reviews.update(reviewId), payload);
    return res.data?.data;
  } catch (err) {
    console.error("Failed to update review:", err);
    return null;
  }
};

export const deleteReview = async (
  reviewId: string
): Promise<{ success: boolean }> => {
  try {
    const res = await axiosApi.delete(EP.reviews.delete(reviewId));
    return res.data;
  } catch (err) {
    console.error("Failed to delete review:", err);
    return { success: false };
  }
};

/* ===================== GET AVAILABILITY ======================== */

// export const getAvailability = async (propertyId: string) => {
//   try {
//     const res = await axiosApi.get(EP.services.getAvailability(propertyId));
//     console.log("BACKEND RAW RESPONSE:", res);
//     return res.data.data;
//   } catch (err) {
//     console.error("Failed to load availability:", err);
//     throw err;
//   }
// };

export const getAvailability = async (propertyId: string, userTZ: string) => {
  try {
    // Detect user timezone
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

    // Call backend with timezone
    const res = await axiosApi.get(
      EP.services.getAvailability(propertyId, userTZ)
    );

    console.log("BACKEND RAW RESPONSE:", res.data.data);

    return res.data.data;
  } catch (err) {
    console.error("Failed to load availability:", err);
    throw err;
  }
};

/* ===================== BOOK APPOINTMENT ======================== */
export const bookAppointment = async (data: {
  propertyId: string;
  day: string;
  slot: string;
}) => {
  try {
    const res = await axiosApi.post(EP.services.book, data);
    console.log("===========>",res);
    return res.data
  } catch (err: any) {
    console.error("Failed to book appointment:", err);
    throw err;
  }
};


// /* ===================== GET MY APPOINTMENTS ======================== */
export const getMyAppointments = async () => {
  try {
    const res = await axiosApi.get(EP.services.myAppointments);
    return res.data.data;
  } catch (err) {
    console.error("Failed to load user appointments:", err);
    return [];
  }
};

/* ===================== UPDATE AVAILABILITY ======================== */
export const updateAvailability = async (
   availability: AvailabilityDay[],
) => {
  try {
    // console.log("Updating availability with:", availability);
    const res = await axiosApi.put(EP.services.updateAvailability, {
      availability
    });
    // console.log("res ==========> ", res.data.data);
    return res.data.data; 
  } catch (err) {
    console.error("Failed to update availability:", err);
    throw err;
  }
};
