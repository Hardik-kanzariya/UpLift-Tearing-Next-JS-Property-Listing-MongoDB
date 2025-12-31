"use client";

import React, { useState } from "react";
import Link from "next/link";
import Model from "@/app/common/Model";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useProperty } from "@/context/PropertyContext";
import { toast } from "react-toastify";
import { updateAvailability } from "@/actions/property";
import { TimePicker } from "@/components/ui/TimePicker";
import { Switch } from "@/components/ui/switch";
import { error } from "console";
import { useRouter } from "next/navigation";
import { CirclePlus, CircleUserRound, LayoutDashboard, SquarePen, Trash } from "lucide-react";
import Image from "next/image";

export default function Sidebar() {
  const {
    providerProperties,
    createProperty,
    editProperty,
    removeProperty,
    fetchProviderFavoriteStats,
  } = useProperty();

  const Router = useRouter();

  // ----------------- STATES -----------------
  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const [loading, setLoading] = useState(false);

  const [selectedPropertyId, setSelectedPropertyId] = useState("");
  const selectedProperty = providerProperties.find(
    (p: any) => p._id === selectedPropertyId
  );

  const [form, setForm] = useState({
    title: "",
    description: "",
    address: "",
    price: "",
    lat: "",
    long: "",
    image: null as File | null,
  });
  /* ---------------- TIME HELPERS ---------------- */
  const toMinutes = (time: string) => {
    if (!time) return 0;
    const [h, m] = time.split(":").map(Number);
    return h * 60 + m;
  };

  /**
   * ❌ BLOCK if:
   * - inside existing slot
   * - partial overlap
   * - exact same
   * - covering existing slot
   */
  const isOverlapping = (
    availability: any[],
    dayIndex: number,
    start: string,
    end: string,
    ignoreIndex?: number
  ) => {
    if (!start || !end) return false;

    const newStart = toMinutes(start);
    const newEnd = toMinutes(end);

    if (newEnd <= newStart) return true;

    return availability[dayIndex].slots.some((slot: any, i: number) => {
      if (i === ignoreIndex) return false;

      const s = toMinutes(slot.start);
      const e = toMinutes(slot.end);

      // CORE OVERLAP RULE
      return newStart < e && newEnd > s;
    });
  };

  const [availabilityDialogOpen, setAvailabilityDialogOpen] = useState(false);

  const [availability, setAvailability] = useState([
    { day: "Monday", enabled: true, slots: [{ start: "09:00", end: "10:00" }] },
    { day: "Tuesday", enabled: false, slots: [] },
    { day: "Wednesday", enabled: false, slots: [] },
    { day: "Thursday", enabled: false, slots: [] },
    { day: "Friday", enabled: false, slots: [] },
    { day: "Saturday", enabled: false, slots: [] },
    { day: "Sunday", enabled: false, slots: [] },
  ]);

  const [alwaysAvailable, setAlwaysAvailable] = useState(false);
  const [manualAvailability, setManualAvailability] = useState<any[] | null>(
    null
  );
  const [slotErrors, setSlotErrors] = useState<{ [key: string]: string }>({});

  // ----------------- UPDATE AVAILABILITY -----------------
  async function handleUpdateAvailability() {
    try {
      await updateAvailability(availability);

      toast.success("Availability updated!");
      setAvailabilityDialogOpen(false);
    } catch (err) {
      toast.error("Failed to update availability");
    }
  }

  // ----------------- ADD SUBMIT -----------------
  async function handleAddSubmit() {
    setLoading(true);
    try {
      await createProperty(form, form.image || undefined);
      toast.success("Property Added!");

      setAddDialogOpen(false);
      resetForm();
      fetchProviderFavoriteStats();
    } catch {
      toast.error("Failed to add property!");
    }
    setLoading(false);
  }

  // ----------------- EDIT SUBMIT -----------------
  async function handleEditSubmit() {
    if (!selectedProperty) return toast.error("Select a property!");

    setLoading(true);
    try {
      await editProperty(selectedProperty._id, form, form.image || undefined);
      toast.success("Property Updated!");

      setEditDialogOpen(false);
      resetForm();
      fetchProviderFavoriteStats();
    } catch {
      toast.error("Failed to update property!");
    }
    setLoading(false);
  }

  // ----------------- DELETE SUBMIT -----------------
  async function handleDeleteSubmit() {
    if (!selectedProperty) return toast.error("Select a property!");

    setLoading(true);
    try {
      await removeProperty(selectedProperty._id);
      toast.success("Property Deleted!");

      setDeleteDialogOpen(false);
      setSelectedPropertyId("");
      fetchProviderFavoriteStats();
    } catch {
      toast.error("Failed to delete property!");
    }
    setLoading(false);
  }

  // ----------------- RESET FORM -----------------
  function resetForm() {
    setForm({
      title: "",
      description: "",
      address: "",
      price: "",
      lat: "",
      long: "",
      image: null,
    });
  }

  return (
    <div className="w-64 bg-white h-screen p-6 sticky top-0">
      <h2 className="text-xl font-bold mb-6 cursor-pointer">Provider Dashboard
      </h2>

      <nav className="space-y-4">
        {/* ADD BUTTON */}
        <button
          onClick={() => setAddDialogOpen(true)}
          className="flex items-center gap-2 text-left w-full hover:text-blue-600 cursor-pointer"
        >
          <CirclePlus /> Add Property
        </button>
        {/* EDIT BUTTON */}
        <button
          onClick={() => setEditDialogOpen(true)}
          className="flex items-center gap-2 text-left w-full hover:text-green-600 cursor-pointer"
        >
          <SquarePen /> Edit Property
        </button>
        {/* DELETE BUTTON */}
        <button
          onClick={() => setDeleteDialogOpen(true)}
          className="flex items-center gap-2 text-left w-full hover:text-red-600 cursor-pointer"
        >
          <Trash /> Delete Property
        </button>
        {/* Manage Availability */}
        <button
          onClick={() => setAvailabilityDialogOpen(true)}
          className="flex items-center w-full text-left hover:text-purple-600"
        >
          <Image
            src="/manage.png"
            alt="Manage Availability"
            width={25}
            height={25}
            className="mr-2"
          />
          <span>Manage Availability</span>
        </button>
        <button
          onClick={() => Router.push("/service-provider-dashboard/profile")}
          className=" text-left w-full hover:text-blue-600 cursor-pointer flex gap-2 items-center"
        >
          <CircleUserRound /> My Profile
        </button>
      </nav>

      {/* ----------------- ADD MODAL ----------------- */}
      <Model
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSubmit={handleAddSubmit}
        showConfirm
        showCancel
        title="Add Property"
      >
        <SidebarForm form={form} setForm={setForm} />
      </Model>

      {/* ----------------- EDIT MODAL ----------------- */}
      <Model
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSubmit={handleEditSubmit}
        showConfirm
        showCancel
        title="Edit Property"
      >
        {/* Select Property Dropdown */}
        <select
          className="w-full border p-2 rounded"
          value={selectedPropertyId}
          onChange={(e) => {
            setSelectedPropertyId(e.target.value);
            const p = providerProperties.find(
              (x: any) => x._id === e.target.value
            );

            if (p) {
              setForm({
                title: p.title,
                description: p.description,
                address: p.address,
                price: p.price.toString(),
                lat: p.lat || "",
                long: p.long || "",
                image: null,
              });
            }
          }}
        >
          <option value="">Select Property</option>
          {providerProperties.map((p: any) => (
            <option key={p._id} value={p._id}>
              {p.title}
            </option>
          ))}
        </select>

        {selectedProperty && <SidebarForm form={form} setForm={setForm} />}
      </Model>

      {/* ----------------- DELETE MODAL ----------------- */}
      <Model
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onSubmit={handleDeleteSubmit}
        showConfirm
        showCancel
        title="Delete Property"
      >
        <select
          className="w-full border p-2 rounded"
          value={selectedPropertyId}
          onChange={(e) => setSelectedPropertyId(e.target.value)}
        >
          <option value="">Select Property</option>
          {providerProperties.map((p: any) => (
            <option key={p._id} value={p._id}>
              {p.title}
            </option>
          ))}
        </select>

        <p className="mt-4 text-red-600 font-semibold">
          Are you sure you want to delete this property?
        </p>
      </Model>

      {/* ---------------- AVAILABILITY MODAL ---------------- */}
      <Model
        open={availabilityDialogOpen}
        onOpenChange={setAvailabilityDialogOpen}
        onSubmit={handleUpdateAvailability}
        showConfirm
        showCancel
        title="Availability"
        description="Control when people can book a call with you"
      >
        <div className="max-h-[420px] overflow-y-auto space-y-5">
          {/* TOP OPTIONS */}
          <div
            className={`border p-3 rounded-lg space-y-2 cursor-pointer ${
              !alwaysAvailable ? "bg-blue-50 border-blue-500" : "bg-gray-50"
            }`}
            onClick={() => {
              setAlwaysAvailable(false);

              if (manualAvailability) {
                setAvailability(manualAvailability); // restore user's slots
              }
            }}
          >
            <label className="cursor-pointer">
              <input type="radio" checked={!alwaysAvailable} readOnly />
              <span className="font-medium pl-1.5">Specific hours</span>
              <p className="text-gray-500">
                Set times for people to book a call with you.
              </p>
            </label>
          </div>

          <div
            className={`border p-3 rounded-lg space-y-2 cursor-pointer ${
              alwaysAvailable ? "bg-blue-50 border-blue-500" : "bg-gray-50"
            }`}
            onClick={() => {
              setManualAvailability(availability); // save user's slots
              setAlwaysAvailable(true);

              setAvailability((prev) =>
                prev.map((day) => ({
                  ...day,
                  enabled: true,
                  slots: [{ start: "09:30", end: "18:30" }],
                }))
              );
            }}
          >
            <label className="cursor-pointer">
              <input type="radio" checked={alwaysAvailable} readOnly />
              <span className="font-medium pl-1.5">Always available</span>
              <p className="text-gray-500">
                People can choose anytime to book a call with you.
              </p>
            </label>
          </div>

          {/* DAYS */}
          {availability.map((day, dayIndex) => (
            <div key={day.day} className="border rounded-lg p-4 space-y-3">
              {/* DAY HEADER */}
              <div className="flex justify-between items-center">
                <span className="font-medium">{day.day}</span>

                <Switch
                  className="data-[state=checked]:bg-blue-600"
                  checked={day.enabled}
                  onCheckedChange={(checked) => {
                    if (alwaysAvailable) return;
                    const copy = [...availability];
                    copy[dayIndex].enabled = checked;

                    if (checked && copy[dayIndex].slots.length === 0) {
                      copy[dayIndex].slots.push({ start: "", end: "" });
                    }

                    setAvailability(copy);
                  }}
                />
              </div>

              {/* TIME SLOTS */}
              {day.enabled && (
                <div className="space-y-2 text-center">
                  {day.slots.map((slot, slotIndex) => (
                    <div key={slotIndex} className="flex items-center gap-3">
                      <TimePicker
                        value={slot.start}
                        className={
                          slotErrors[`${dayIndex}-${slotIndex}-start`]
                            ? "border border-red-500 focus:ring-red-500"
                            : ""
                        }
                        onChange={(val) => {
                          const end = slot.end;

                          if (
                            isOverlapping(
                              availability,
                              dayIndex,
                              val,
                              end,
                              slotIndex
                            )
                          ) {
                            toast.error("Overlapping availability not allowed");
                            return;
                          }

                          const copy = [...availability];
                          copy[dayIndex].slots[slotIndex].start = val;
                          setAvailability(copy);
                        }}
                      />

                      <span className="text-sm">to</span>

                      <TimePicker
                        value={slot.end}
                        className={
                          slotErrors[`${dayIndex}-${slotIndex}-end`]
                            ? "border border-red-500 focus:ring-red-500"
                            : ""
                        }
                        onChange={(val) => {
                          const start = slot.start;

                          if (
                            isOverlapping(
                              availability,
                              dayIndex,
                              start,
                              val,
                              slotIndex
                            )
                          ) {
                            toast.error("Overlapping availability not allowed");
                            return;
                          }

                          const copy = [...availability];
                          copy[dayIndex].slots[slotIndex].end = val;
                          setAvailability(copy);
                        }}
                      />
                      {(slotErrors[`${dayIndex}-${slotIndex}-start`] ||
                        slotErrors[`${dayIndex}-${slotIndex}-end`]) && (
                        <p className="text-xs text-red-500 mt-1">
                          This time slot overlaps with another slot
                        </p>
                      )}

                      <button
                        className="text-red-500"
                        onClick={() => {
                          const copy = [...availability];
                          copy[dayIndex].slots.splice(slotIndex, 1);
                          setAvailability(copy);
                        }}
                      >
                        ✖
                      </button>
                    </div>
                  ))}

                  {/* ADD MORE HOURS */}
                  <button
                    className="text-blue-600 text-sm hover:underline mt-3"
                    onClick={() => {
                      const copy = [...availability];
                      copy[dayIndex].slots.push({ start: "", end: "" });
                      setAvailability(copy);
                    }}
                  >
                    + Add more hours
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </Model>
    </div>
  );
}

/* ----------------- REUSABLE FORM COMPONENT ----------------- */
function SidebarForm({ form, setForm }: any) {
  return (
    <div className="space-y-4">
      <Input
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
      />
      <Input
        placeholder="Description"
        value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
      />
      <Input
        placeholder="Address"
        value={form.address}
        onChange={(e) => setForm({ ...form, address: e.target.value })}
      />
      <Input
        type="number"
        placeholder="Price"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: e.target.value })}
      />
      <div className="grid grid-cols-2 gap-4">
        <Input
          placeholder="Latitude"
          value={form.lat}
          onChange={(e) => setForm({ ...form, lat: e.target.value })}
        />
        <Input
          placeholder="Longitude"
          value={form.long}
          onChange={(e) => setForm({ ...form, long: e.target.value })}
        />
      </div>
      <Input
        type="file"
        accept="image/*"
        onChange={(e) =>
          setForm({ ...form, image: e.target.files?.[0] || null })
        }
      />
    </div>
  );
}
