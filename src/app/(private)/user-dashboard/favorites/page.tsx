"use client";

import React, { useEffect, useState } from "react";
import { useProperty } from "@/context/PropertyContext";
import { Loader2, Heart } from "lucide-react";

export default function MyFavorites() {
  const { properties, favorites, loading, toggleFavorite } = useProperty();
  const [favoriteProperties, setFavoriteProperties] = useState<any[]>([]);

  useEffect(() => {
    const favProps = properties.filter((p: any) => favorites.includes(p._id));
    setFavoriteProperties(favProps);
  }, [properties, favorites]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-gray-700" />
      </div>
    );

  if (favoriteProperties.length === 0)
    return (
      <div className="p-6 max-w-6xl mx-auto text-center text-gray-500">
        <h1 className="text-3xl font-semibold mb-4">My Favorites</h1>
        <p>You haven't favorited any properties yet.</p>
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-semibold">My Favorites</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {favoriteProperties.map((p) => (
          <div key={p._id} className="relative bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition">
            <img src={p.profileImage || "/placeholder-img.png"} onError={(e) => (e.currentTarget.src = "/placeholder-img.png")} className="w-full h-50 object-cover transition-transform duration-500 hover:scale-110" />
            <div className="p-4 space-y-2">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold">{p.title}</h2>

                <div className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer transition-colors ${favorites.includes(p._id) ? "bg-red-500 text-white" : "bg-gray-200 text-gray-500"}`} onClick={() => toggleFavorite(p._id)}>
                  <Heart className="w-5 h-5" />
                </div>
              </div>

              <p className="text-sm text-gray-600">{p.address}</p>
              <p className="text-blue-700 text-lg font-medium">₹{p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
