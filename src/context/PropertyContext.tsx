"use client";

import { createContext, useContext, useState, useEffect } from "react";
import {
  getAllProperties,
  addProperty,
  deleteProperty,
  updateProperty,
  approveProperty,
  getFavorites,
  addFavorite,
  removeFavorite,
  getProviderFavorites,
  createReview,
  getReviewsByProperty,
  getReviewStats,
  updateReview,
  deleteReview,
  getAvailability,
  bookAppointment,
  getMyAppointments,
  updateAvailability,
} from "@/actions/property";
import { string } from "zod";
import { PropertyType } from "@/types/property.types";
import { toast } from "react-toastify";

const PropertyContext = createContext<any>(null);
export const useProperty = () => useContext(PropertyContext);

export const PropertyProvider = ({ children }: any) => {
  const [properties, setProperties] =useState<PropertyType[]>([]); 
  const [providerProperties, setProviderProperties] = useState<any[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  // ⭐ REVIEW STATES
  const [reviews, setReviews] = useState<any[]>([]);
  const [reviewStats, setReviewStats] = useState<any>({});
  const [reviewLoading, setReviewLoading] = useState(false);

// ⭐ APPOINTMENT STATES
const [bookingLoading, setBookingLoading] = useState(false);

// ⭐ MY APPOINTMENTS STATE
const [myAppointments, setMyAppointments] = useState<any[]>([]);

 const [availability, setAvailability] = useState([
    { day: "Monday", slots: [{ start: "09:00 AM", end: "10:00 AM" }] },
    { day: "Tuesday", slots: [] },
    { day: "Wednesday", slots: [] },
    { day: "Thursday", slots: [] },
    { day: "Friday", slots: [] },
    { day: "Saturday", slots: [] },
    { day: "Sunday", slots: [] },
  ]);

  /* ---------------- UPDATE AVAILABILITY ---------------- */
 const handleUpdateAvailability = async  () => {
    try {
      await updateAvailability(availability);
      toast.success("Availability updated successfully!");
      setAvailabilityDialogOpen(false);
    } catch (err) {
      toast.error("Failed to update availability");
    }
  }



// const fetchAvailability = async (propertyId: string) => {
//   try {
//     const data = await getAvailability(propertyId);

//     console.log("FINAL AVAILABILITY ARRAY:", data);

//     setAvailability(data); // store in state
//     return data;
//   } catch (err) {
//     console.log("fetchAvailability error:", err);
//     setAvailability([[]]);
//     return [];
//   }
// };

// 
 

const fetchMyAppointments = async () => {
  try {
    const res = await getMyAppointments();
    console.log("USER APPOINTMENTS:", res);

    setMyAppointments(res || []);
    return res;
  } catch (err) {
    console.error("Failed to load user appointments:", err);
    setMyAppointments([]);
    return [];
  }
};


const fetchAvailability = async (propertyId: string) => {
  try {
    const userTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;

    const data = await getAvailability(propertyId, userTZ);

    console.log("FINAL AVAILABILITY ARRAY:", data);

    setAvailability(data);
    return data;
  } catch (err) {
    console.log("fetchAvailability error:", err);
    setAvailability([]);
    return [];
  }
};


const createAppointment = async (data: {
  propertyId: string;
  day: string;
  slot: string;
}) => {
  try {
    setBookingLoading(true);

    const res = await bookAppointment(data);

    await fetchAvailability(data.propertyId);

    return res;
  } catch (err) {
    console.error("Failed to book appointment:", err);
    throw err;
  } finally {
    setBookingLoading(false);
  }
};


  /* ----------------------------------------
      FETCH ALL PROPERTIES
  ---------------------------------------- */
  const fetchProperties = async () => {
    try {
      setLoading(true);
      const res = await getAllProperties({});
      // console.log("res ====>",res);
      setProperties(res || []);
    } catch {
      console.error("Failed to fetch properties");
    } finally {
      setLoading(false);
    }
  };

  /* ----------------------------------------
      FETCH USER FAVORITES
  ---------------------------------------- */
  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();

      const idFrom = (raw: any) =>
        typeof raw === "string"
          ? raw
          : raw?.$oid
          ? raw.$oid
          : raw?.toString()
          ? raw.toString()
          : "";

      setFavorites(res.map((p: any) => idFrom(p._id)));
    } catch {
      console.error("Failed to fetch favorites");
      setFavorites([]);
    }
  };

  /* ----------------------------------------
      FETCH PROVIDER FAVORITE STATS
  ---------------------------------------- */
  const fetchProviderFavoriteStats = async () => {
    try {
      const res = await getProviderFavorites();
      setProviderProperties(res || []);
    } catch {
      console.error("Failed to fetch provider favorites");
    }
  };

  /* ----------------------------------------
      TOGGLE FAVORITE
  ---------------------------------------- */
  const toggleFavorite = async (propertyId: string) => {
    const alreadyFav = favorites.includes(propertyId);

    setFavorites((prev) =>
      alreadyFav ? prev.filter((f) => f !== propertyId) : [...prev, propertyId]
    );

    try {
      if (alreadyFav) await removeFavorite(propertyId);
      else await addFavorite(propertyId);

      fetchProviderFavoriteStats();
    } catch {
      console.error("Toggle favorite failed");

      setFavorites((prev) =>
        alreadyFav
          ? [...prev, propertyId]
          : prev.filter((f) => f !== propertyId)
      );
    }
  };

  /* ----------------------------------------
      FETCH ALL REVIEWS
  ---------------------------------------- */
  const fetchReviews = async (propertyId: string) => {
    try {
      setReviewLoading(true);
      const res = await getReviewsByProperty(propertyId);
      setReviews(res || []);
    } catch {
      console.error("Failed to fetch reviews");
      setReviews([]);
    } finally {
      setReviewLoading(false);
    }
  };

  /* ----------------------------------------
      FETCH ONE PROPERTY’S REVIEW STATS
  ---------------------------------------- */
  const fetchReviewStats = async (propertyId: string) => {
    try {
      const res = await getReviewStats(propertyId);

      setReviewStats((prev: any) => ({
        ...prev,
        [propertyId]: res || { averageRating: 0, totalReviews: 0 },
      }));
    } catch {
      console.error("Failed to fetch stats");
    }
  };

  /* ----------------------------------------
   FETCH ALL REVIEW STATS FOR PROVIDER DASHBOARD
  ---------------------------------------- */
  const fetchAllReviewStats = async () => {
    try {
      const statsObj: any = {};

      for (const prop of providerProperties) {
        const s = await getReviewStats(prop._id);

        statsObj[prop._id] = s || {
          averageRating: 0,
          totalReviews: 0,
        };
      }

      setReviewStats(statsObj);
    } catch (err) {
      console.log("Failed to load all stats:", err);
    }
  };

  /* ----------------------------------------
      CREATE REVIEW
  ---------------------------------------- */
  const addReview = async (
    propertyId: string,
    rating: number,
    comment: string
  ) => {
    try {
      await createReview({ propertyId, rating, comment });

      fetchReviews(propertyId);
      fetchReviewStats(propertyId);
    } catch {
      console.error("Failed to create review");
    }
  };

  /* ----------------------------------------
      UPDATE REVIEW
  ---------------------------------------- */
  const editReview = async (
    reviewId: string,
    rating: number,
    comment: string,
    propertyId: string
  ) => {
    try {
      await updateReview(reviewId, { rating, comment });

      fetchReviews(propertyId);
      fetchReviewStats(propertyId);
    } catch {
      console.error("Failed to update review");
    }
  };

  /* ----------------------------------------
      DELETE REVIEW
  ---------------------------------------- */
  const removeReview = async (reviewId: string, propertyId: string) => {
    try {
      await deleteReview(reviewId);

      fetchReviews(propertyId);
      fetchReviewStats(propertyId);
    } catch {
      console.error("Failed to delete review");
    }
  };

  /* ----------------------------------------
      CRUD FOR PROPERTIES
  ---------------------------------------- */
  const createProperty = async (data: any, file?: File) => {
    await addProperty(data, file);
    await fetchProperties();
    await fetchProviderFavoriteStats();
  };

  const removeProperty = async (id: string) => {
    await deleteProperty(id);
    await fetchProperties();
    await fetchProviderFavoriteStats();
  };

  const editProperty = async (id: string, data: any, file?: File) => {
    await updateProperty(id, data, file);
    await fetchProperties();
    await fetchProviderFavoriteStats();
  };

  const toggleApprove = async (id: string) => {
    await approveProperty(id);
    await fetchProperties();
    await fetchProviderFavoriteStats();
  };

  /* ----------------------------------------
      INITIAL LOAD
  ---------------------------------------- */
  useEffect(() => {
    fetchProperties();
    fetchFavorites();
    fetchProviderFavoriteStats();
  }, []);

  /* ----------------------------------------
      WHEN PROVIDER PROPERTIES LOAD → load stats
  ---------------------------------------- */
  useEffect(() => {
    if (providerProperties.length > 0) {
      fetchAllReviewStats();
    }
  }, [providerProperties]);

  return (
    <PropertyContext.Provider
      value={{
        properties,
        providerProperties,
        favorites,
        loading,
        toggleFavorite,

        // properties
        fetchProperties,
        createProperty,
        editProperty,
        removeProperty,
        toggleApprove,

        // favorites
        fetchFavorites,
        fetchProviderFavoriteStats,

        // reviews
        reviews,
        reviewStats,
        reviewLoading,
        fetchReviews,
        fetchReviewStats,
        fetchAllReviewStats,
        addReview,
        editReview,
        removeReview,

        // appointments
        availability,
        fetchAvailability,
        createAppointment,
        bookingLoading,

        // my appointments
        myAppointments,
        fetchMyAppointments,

        // update availability
        handleUpdateAvailability,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};
function setAvailabilityDialogOpen(arg0: boolean) {
  throw new Error("Function not implemented.");
}

