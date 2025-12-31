"use client";

import React, { useEffect, useState } from "react";
import { useProperty } from "@/context/PropertyContext";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Loader2, Pencil, Trash2, PlusCircle } from "lucide-react";

import Model from "@/app/common/Model";
import { toast } from "react-toastify";

import {
  ProviderPropertyType,
  NewPropertyForm,
  EditPropertyForm,
} from "@/types/property.types";
import { ReviewType } from "@/types/review.types";

export default function ServiceProviderDashboard() {
  const {
    providerProperties,
    fetchProviderFavoriteStats,
    loading,
    removeProperty,
    editProperty,
    createProperty,
    reviewStats,
  } = useProperty();

  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [addDialogOpen, setAddDialogOpen] = useState(false);

  const [selectedProperty, setSelectedProperty] =
    useState<ProviderPropertyType | null>(null);

  const [newProperty, setNewProperty] = useState<NewPropertyForm>({
    title: "",
    description: "",
    address: "",
    price: "",
    lat: "",
    long: "",
    image: null,
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    fetchProviderFavoriteStats();
  }, []);

  const paginatedProperties = providerProperties.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  /* ---------------------------------------
      DELETE PROPERTY
  --------------------------------------- */
  async function handleDelete() {
    if (!selectedProperty) return;

    setActionLoading(selectedProperty._id);
    try {
      await removeProperty(selectedProperty._id);
      toast.success("Property deleted successfully!");

      await fetchProviderFavoriteStats();
      setDeleteDialogOpen(false);
    } catch {
      toast.error("Failed to delete property!");
    } finally {
      setActionLoading(null);
    }
  }

  /* ---------------------------------------
      EDIT PROPERTY
  --------------------------------------- */
  async function handleEditSubmit() {
    if (!selectedProperty) return;

    setActionLoading(selectedProperty._id);

    const payload: EditPropertyForm = {
      title: selectedProperty.title,
      description: selectedProperty.description,
      address: selectedProperty.address,
      price: String(selectedProperty.price),
      lat: selectedProperty.lat ?? "",
      long: selectedProperty.long ?? "",
      image:
        selectedProperty.image instanceof File
          ? selectedProperty.image
          : undefined,
    };

    try {
      await editProperty(selectedProperty._id, payload, payload.image);
      toast.success("Property updated successfully!");
      await fetchProviderFavoriteStats();
      setEditDialogOpen(false);
    } catch {
      toast.error("Failed to update property!");
    } finally {
      setActionLoading(null);
    }
  }

  /* ---------------------------------------
      ADD PROPERTY
  --------------------------------------- */
  async function handleAddSubmit() {
    setActionLoading("add");

    const payload: NewPropertyForm = { ...newProperty };

    try {
      await createProperty(
        {
          title: payload.title,
          description: payload.description,
          address: payload.address,
          price: payload.price,
          lat: payload.lat,
          long: payload.long,
        },
        payload.image || undefined
      );

      toast.success("Property added successfully!");
      await fetchProviderFavoriteStats();

      setAddDialogOpen(false);
      setNewProperty({
        title: "",
        description: "",
        address: "",
        price: "",
        lat: "",
        long: "",
        image: null,
      });
    } catch {
      toast.error("Failed to add property!");
    } finally {
      setActionLoading(null);
    }
  }

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-gray-700" />
      </div>
    );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-semibold cursor-pointer">My Properties</h1>

        <Button
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 cursor-pointer"
          onClick={() => setAddDialogOpen(true)}
        >
          <PlusCircle className="w-5 h-5" />
          Add Property
        </Button>
      </div>

      {/* TABLE */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-white border-b  text-left">
            <tr>
              <th className="p-4 cursor-pointer">Property</th>
              <th className="p-4 cursor-pointer">Price</th>
              <th className="p-4 cursor-pointer">Status</th>
              <th className="p-4 text-center cursor-pointer">Favorites ❤️</th>
              <th className="p-4 text-center cursor-pointer">Rating ⭐</th>
              <th className="p-4 text-right cursor-pointer">Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedProperties.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-6 text-gray-500">
                  No properties found.
                </td>
              </tr>
            )}

            {paginatedProperties.map((p: any) => (
              <tr key={p._id} className="border-b hover:bg-gray-50">
                <td className="p-4">
                  <div className="font-medium">{p.title}</div>
                  <div className="text-sm text-gray-500">{p.address}</div>
                </td>

                <td className="p-4">₹{p.price}</td>

                <td className="p-4">
                  {p.isApproved ? (
                    <Badge className="bg-green-600 cursor-pointer">
                      Approved
                    </Badge>
                  ) : (
                    <Badge className="bg-yellow-500 cursor-pointer">
                      Pending
                    </Badge>
                  )}
                </td>

                <td className="p-4 text-center font-semibold text-red-500">
                  {p.favoritesCount ?? 0}
                </td>

                <td className="p-4 text-center">
                  <div className="font-semibold text-yellow-600">
                    ⭐ {reviewStats?.[p._id]?.averageRating ?? 0}
                  </div>
                  <div className="text-xs text-gray-500">
                    {reviewStats?.[p._id]?.totalReviews ?? 0} reviews
                  </div>
                </td>

                <td className="p-4 flex justify-end gap-2">
                  <Button
                    size="sm"
                    className="bg-gray-700 hover:bg-gray-800 cursor-pointer"
                    onClick={() => {
                      setSelectedProperty({
                        ...p,
                        lat: p.lat ?? "",
                        long: p.long ?? "",
                        image: null,
                      });
                      setEditDialogOpen(true);
                    }}
                  >
                    <Pencil className="w-4 h-4 mr-1" />
                    Edit
                  </Button>

                  <Button
                    size="sm"
                    className="cursor-pointer"
                    variant="destructive"
                    disabled={actionLoading === p._id}
                    onClick={() => {
                      setSelectedProperty(p);
                      setDeleteDialogOpen(true);
                    }}
                  >
                    {actionLoading === p._id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Trash2 className="w-4 h-4 mr-1" />
                    )}
                    Delete
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-between items-center mt-4">
        <Button
          className="cursor-pointer"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Previous
        </Button>

        <p>
          Page {currentPage} of{" "}
          {Math.ceil(providerProperties.length / pageSize)}
        </p>

        <Button
          disabled={currentPage * pageSize >= providerProperties.length}
          className="cursor-pointer"
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Next
        </Button>
      </div>

      {/* DELETE MODAL */}
      <Model
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        onSubmit={handleDelete}
        showConfirm
        showCancel
        title="Confirm Delete"
      >
        <p>Are you sure you want to delete this property?</p>
      </Model>

      {/* EDIT MODAL */}
      <Model
        open={editDialogOpen}
        onOpenChange={setEditDialogOpen}
        onSubmit={handleEditSubmit}
        showConfirm
        showCancel
        title="Edit Property"
      >
        {selectedProperty && (
          <div className="space-y-4">
            <Input
              placeholder="Title"
              value={selectedProperty.title}
              onChange={(e) =>
                setSelectedProperty({
                  ...selectedProperty,
                  title: e.target.value,
                })
              }
            />
            <Input
              placeholder="Description"
              value={selectedProperty.description}
              onChange={(e) =>
                setSelectedProperty({
                  ...selectedProperty,
                  description: e.target.value,
                })
              }
            />
            <Input
              placeholder="Address"
              value={selectedProperty.address}
              onChange={(e) =>
                setSelectedProperty({
                  ...selectedProperty,
                  address: e.target.value,
                })
              }
            />
            <Input
              type="number"
              placeholder="Price"
              value={selectedProperty.price}
              onChange={(e) =>
                setSelectedProperty({
                  ...selectedProperty,
                  price: Number(e.target.value),
                })
              }
            />

            <div className="grid grid-cols-2 gap-4">
              <Input
                placeholder="Latitude"
                value={selectedProperty.lat}
                onChange={(e) =>
                  setSelectedProperty({
                    ...selectedProperty,
                    lat: e.target.value,
                  })
                }
              />
              <Input
                placeholder="Longitude"
                value={selectedProperty.long}
                onChange={(e) =>
                  setSelectedProperty({
                    ...selectedProperty,
                    long: e.target.value,
                  })
                }
              />
            </div>

            <Input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setSelectedProperty({
                  ...selectedProperty,
                  image: e.target.files?.[0] || null,
                })
              }
            />
          </div>
        )}
      </Model>

      {/* ADD MODAL */}
      <Model
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onSubmit={handleAddSubmit}
        showConfirm
        showCancel
        title="Add Property"
      >
        <div className="space-y-4">
          <Input
            placeholder="Title"
            value={newProperty.title}
            onChange={(e) =>
              setNewProperty({ ...newProperty, title: e.target.value })
            }
          />
          <Input
            placeholder="Description"
            value={newProperty.description}
            onChange={(e) =>
              setNewProperty({ ...newProperty, description: e.target.value })
            }
          />
          <Input
            placeholder="Address"
            value={newProperty.address}
            onChange={(e) =>
              setNewProperty({ ...newProperty, address: e.target.value })
            }
          />
          <Input
            type="number"
            placeholder="Price"
            value={newProperty.price}
            onChange={(e) =>
              setNewProperty({ ...newProperty, price: e.target.value })
            }
          />

          <div className="grid grid-cols-2 gap-4">
            <Input
              placeholder="Latitude"
              value={newProperty.lat}
              onChange={(e) =>
                setNewProperty({ ...newProperty, lat: e.target.value })
              }
            />
            <Input
              placeholder="Longitude"
              value={newProperty.long}
              onChange={(e) =>
                setNewProperty({ ...newProperty, long: e.target.value })
              }
            />
          </div>

          <Input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setNewProperty({
                ...newProperty,
                image: e.target.files?.[0] || null,
              })
            }
          />
        </div>
      </Model>
    </div>
  );
}
