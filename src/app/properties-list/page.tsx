"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useProperty } from "@/context/PropertyContext";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, Heart } from "lucide-react";
import Model from "@/app/common/Model";
import { useAuth } from "@/context/AuthContext";
import { PropertyType, SortOrder } from "@/types/property.types";
import { toast } from "react-toastify";

export default function PropertiesList() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  const {
    properties,
    favorites,
    loading,
    toggleFavorite,
    fetchReviews,
    addReview,
    reviewLoading,
    reviews,
    availability,
    fetchAvailability,
    createAppointment,
    bookingLoading,
  } = useProperty();

  const { user, isLoggedIn, role } = useAuth();

  const [page, setPage] = useState<number>(
    Number(searchParams.get("page")) || 1
  );
  const [totalPages, setTotalPages] = useState<number>(1);

  const [search, setSearch] = useState<string>(
    searchParams.get("search") || ""
  );
  const [priceMin, setPriceMin] = useState<string>(
    searchParams.get("priceMin") || ""
  );
  const [priceMax, setPriceMax] = useState<string>(
    searchParams.get("priceMax") || ""
  );
  const [sortOrder, setSortOrder] = useState<SortOrder>(
    (searchParams.get("sortOrder") as SortOrder) || "desc"
  );

  // Review Modal States
  const [reviewOpen, setReviewOpen] = useState<boolean>(false);
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>("");

  // Appointment Modal States
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [availabilityData, setAvailabilityData] = useState<any[]>([]);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [bookingMsg, setBookingMsg] = useState<string>("");

  const loadAvailability = async (propertyId: string) => {
    const slots = await fetchAvailability(propertyId);
    console.log("FINAL AVAILABILITY:", slots);
    setAvailabilityData(slots);
  };

  const bookAppointment = async () => {
    if (!selectedProperty || !selectedDay || !selectedSlot) {
      setBookingMsg("Please select day and slot.");
      return;
    }

    try {
      const res = await createAppointment({
        propertyId: selectedProperty,
        day: selectedDay,
        slot: selectedSlot,
      });

      setBookingMsg("");
      setAppointmentOpen(false);
      toast.success("Appointment booked successfully!");
    } catch (err: any) {
      setBookingMsg(err?.response?.data?.message || "Booking failed");
      toast.error(err?.response?.data?.message || "Booking failed");
    }
  };

  // Debounce Ref
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // FILTERED PROPERTIES
  const filteredProperties: PropertyType[] = properties
    .filter((p: PropertyType) => p.isApproved)
    .filter((p: PropertyType) =>
      search ? p.title.toLowerCase().includes(search.toLowerCase()) : true
    )
    .filter((p: PropertyType) =>
      priceMin ? p.price >= Number(priceMin) : true
    )
    .filter((p: PropertyType) =>
      priceMax ? p.price <= Number(priceMax) : true
    )
    .sort((a: PropertyType, b: PropertyType) =>
      sortOrder === "asc" ? a.price - b.price : b.price - a.price
    );

  const itemsPerPage = 6;
  const lastIndex = page * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = filteredProperties.slice(firstIndex, lastIndex);

  const computedTotalPages = Math.ceil(
    filteredProperties.length / itemsPerPage
  );

  useEffect(() => {
    setTotalPages(computedTotalPages);
  }, [filteredProperties.length]);

  // Debounce for Filters
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(() => {
      const params = new URLSearchParams();

      if (search) params.set("search", search);
      if (priceMin) params.set("priceMin", priceMin);
      if (priceMax) params.set("priceMax", priceMax);
      if (sortOrder) params.set("sortOrder", sortOrder);

      params.set("page", "1");

      router.replace(`${pathname}?${params.toString()}`);
      setPage(1);
    }, 400);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search, priceMin, priceMax, sortOrder]);

  const clearFilters = () => {
    setSearch("");
    setPriceMin("");
    setPriceMax("");
    setSortOrder("desc");
  };

  // Submit Review
  const handleReviewSubmit = async () => {
    if (!selectedProperty || rating === 0 || comment.trim() === "") {
      alert("Please add rating & comment.");
      return;
    }

    await addReview(selectedProperty, rating, comment);

    setReviewOpen(false);
    setRating(0);
    setComment("");
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-gray-700" />
      </div>
    );

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <h1 className="text-3xl font-semibold">Available Properties</h1>

      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Input
          placeholder="Search properties..."
          value={search}
          className="md:col-span-2"
          onChange={(e) => setSearch(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Min Price"
          value={priceMin}
          onChange={(e) => setPriceMin(e.target.value)}
        />

        <Input
          type="number"
          placeholder="Max Price"
          value={priceMax}
          onChange={(e) => setPriceMax(e.target.value)}
        />

        <select
          className="border rounded p-2 cursor-pointer"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value as SortOrder)}
        >
          <option value="desc">Price: High → Low</option>
          <option value="asc">Price: Low → High</option>
        </select>

        <Button
          variant="outline"
          className="cursor-pointer"
          onClick={clearFilters}
        >
          Clear
        </Button>
      </div>

      {/* Property Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {currentItems.length === 0 ? (
          <p className="text-gray-500">No properties found.</p>
        ) : (
          currentItems.map((p: PropertyType) => (
            <div
              key={p._id}
              className="relative bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition"
            >
              <img
                src={p.profileImage || "/placeholder-img.png"}
                onError={(e) => (e.currentTarget.src = "/placeholder-img.png")}
                className="w-full h-50 object-cover transition-transform duration-500 hover:scale-110"
              />

              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-semibold">{p.title}</h2>

                  {isLoggedIn && role === "user" && (
                    <div
                      className={`w-8 h-8 flex items-center justify-center rounded-full cursor-pointer transition-colors ${
                        favorites.includes(String(p._id))
                          ? "bg-red-500 text-white"
                          : "bg-gray-200 text-gray-500"
                      }`}
                      onClick={() => toggleFavorite(String(p._id))}
                    >
                      <Heart className="w-5 h-5" />
                    </div>
                  )}
                </div>

                <p className="text-sm text-gray-600">{p.address}</p>
                <p className="text-blue-700 text-lg font-medium">₹{p.price}</p>

                {isLoggedIn && role === "user" && (
                  <Button
                    className="w-full mt-2 cursor-pointer"
                    onClick={() => {
                      setSelectedProperty(String(p._id));
                      fetchReviews(String(p._id));
                      setReviewOpen(true);
                    }}
                  >
                    Add Review
                  </Button>
                )}
                {isLoggedIn && role === "user" && (
                  <Button
                    className="w-full mt-2 bg-green-600 hover:bg-green-700 cursor-pointer"
                    onClick={ () => {
                      setSelectedProperty(p._id);
                      loadAvailability(p._id);
                      setAppointmentOpen(true);
                    }}
                  >
                    Book Appointment
                  </Button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-6">
        <Button disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
          Previous
        </Button>

        <span className="font-medium">
          Page {page} / {totalPages}
        </span>

        <Button
          disabled={page >= totalPages}
          onClick={() => setPage((p) => p + 1)}
        >
          Next
        </Button>
      </div>

      {/* Review Modal */}
      <Model
        open={reviewOpen}
        onOpenChange={setReviewOpen}
        title="Add a Review"
        showCancel
        showConfirm
        onSubmit={handleReviewSubmit}
      >
        <div className="space-y-4">
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={`cursor-pointer text-2xl ${
                  rating >= star ? "text-yellow-500" : "text-gray-400"
                }`}
                onClick={() => setRating(star)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Write your review..."
            className="w-full border rounded p-2"
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>
      </Model>
      {/* Appointment Modal */}
      <Model
        open={appointmentOpen}
        onOpenChange={setAppointmentOpen}
        title="Book Appointment"
        showCancel
        showConfirm
        onSubmit={bookAppointment}
      >
        <div className="space-y-4">
          {/* Day Selection */}
          <div>
            <h3 className="font-medium mb-2 cursor-pointer">Select Day</h3>
            <div className="grid grid-cols-3 gap-2">
              {availabilityData.map((dayObj) => (
                <Button
                  key={dayObj.day}
                  variant={selectedDay === dayObj.day ? "default" : "outline"}
                  onClick={() => {
                    setSelectedDay(dayObj.day);
                    setSelectedSlot(null);
                  }}
                  className="cursor-pointer"
                >
                  {dayObj.day}
                </Button>
              ))}
            </div>
          </div>

          {/* Slot Selection */}
          {selectedDay && (
            <div>
              <h3 className="font-medium mb-2 cursor-pointer">
                Available Slots
              </h3>

              <div className="grid grid-cols-3 gap-2">
                {availabilityData
                  .find((d) => d.day === selectedDay)
                  ?.slots.map((slot:string, idx:number) => (
                    <Button
                      key={idx}
                      variant={selectedSlot === slot ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </Button>
                  ))}
              </div>
            </div>
          )}

          {bookingMsg && <p className="text-red-600 text-sm">{bookingMsg}</p>}
        </div>
      </Model>
    </div>
  );
}
