"use client";

import { useState } from "react";
import { useProperty } from "@/context/PropertyContext";

import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, Pencil, Trash2, CheckCircle, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import Model from "@/app/common/Model";
import { toast } from "react-toastify";

import {
  AdminPropertyType,
  AdminEditForm,
} from "@/types/auth.types";

export default function AdminDashboard() {
  const {
    properties,
    loading,
    removeProperty,
    editProperty,
    toggleApprove,
  } = useProperty();

  // To track which item is loading
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const [openDialog, setOpenDialog] = useState(false);

  const [selectedProperty, setSelectedProperty] =
    useState<AdminPropertyType | null>(null);

  const [form, setForm] = useState<AdminEditForm>({
    title: "",
    description: "",
    price: "",
    address: "",
  });

  const [formLoading, setFormLoading] = useState(false);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const lastIndex = currentPage * itemsPerPage;
  const firstIndex = lastIndex - itemsPerPage;

  const currentItems = properties.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(properties.length / itemsPerPage);

  /* =================== DELETE PROPERTY ======================== */
        
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this property?")) return;

    setActionLoading(id);
    try {
      await removeProperty(id);
      toast.success("Property deleted successfully!");
    } catch (error) {
      toast.error("Failed to delete property!");
    } finally {
      setActionLoading(null);
    }
  };

  /* ===================   OPEN EDIT MODAL ======================== */

  const openUpdateDialog = (property: AdminPropertyType) => {
    setSelectedProperty(property);
    setForm({
      title: property.title,
      description: property.description ?? "",
      price: property.price.toString(),
      address: property.address,
    });
    setOpenDialog(true);
  };

  /* ==================== UPDATE PROPERTY ======================= */
        
  const handleUpdate = async () => {
    if (!selectedProperty) return;

    setFormLoading(true);

    const data = new FormData();
    data.append("title", form.title);
    data.append("description", form.description);
    data.append("price", form.price);
    data.append("address", form.address);

    try {
      await editProperty(selectedProperty._id, data);
      toast.success("Property updated successfully!");
      setOpenDialog(false);
    } catch (error) {
      toast.error("Failed to update property!");
    } finally {
      setFormLoading(false);
    }
  };

  /* ==================  TOGGLE APPROVAL ========================= */
       
  const handleToggleApproval = async (property: AdminPropertyType) => {
    setActionLoading(property._id);

    try {
      await toggleApprove(property._id);

      if (property.isApproved) {
        toast.info("Property unapproved");
      } else {
        toast.success("Property approved");
      }
    } catch {
      toast.error("Failed to change approval status");
    } finally {
      setActionLoading(null);
    }
  };

  /* =================== LOADING SCREEN ========================  */
        
  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-10 h-10 text-gray-700" />
      </div>
    );

  return (
    <div className="p-6">
      <h1 className="text-3xl font-semibold mb-6 cursor-pointer">Admin Dashboard</h1>

      {/* TABLE */}
      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        <table className="w-full border-collapse">
          <thead className="bg-white text-left border-b">
            <tr>
              <th className="p-4">Property</th>
              <th className="p-4">Owner</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center p-6 text-gray-500">
                  No properties found.
                </td>
              </tr>
            ) : (
              currentItems.map((p: AdminPropertyType) => (
                <tr key={p._id} className="border-b hover:bg-gray-50">
                  <td className="p-4">
                    <div className="font-medium">{p.title}</div>
                    <div className="text-sm text-gray-500">{p.address}</div>
                  </td>

                  <td className="p-4">
                    {p.ownerId?.username || p.ownerId?.name || "—"}
                  </td>

                  <td className="p-4">₹{p.price}</td>

                  <td className="p-4">
                    {p.isApproved ? (
                      <Badge className="bg-green-600">Approved</Badge>
                    ) : (
                      <Badge className="bg-yellow-500">Pending</Badge>
                    )}
                  </td>

                  <td className="p-4 flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                          <MoreHorizontal className="w-5 h-5" />
                        </Button>
                      </DropdownMenuTrigger>

                      <DropdownMenuContent align="end" className="w-48">
                        {/* Edit */}
                        <DropdownMenuItem
                          onClick={() => openUpdateDialog(p)}
                          className="cursor-pointer"
                        >
                          <Pencil className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>

                        {/* Approve / Unapproved */}
                        <DropdownMenuItem
                          onClick={() => handleToggleApproval(p)}
                          disabled={actionLoading === p._id}
                        >
                          {actionLoading === p._id ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          ) : (
                            <CheckCircle className="w-4 h-4 mr-2" />
                          )}
                          {p.isApproved ? "Unapproved" : "Approve"}
                        </DropdownMenuItem>

                        <DropdownMenuSeparator />

                        {/* Delete */}
                        <DropdownMenuItem
                          className="text-red-600 cursor-pointer"
                          onClick={() => handleDelete(p._id)}
                          disabled={actionLoading === p._id}
                        >
                          {actionLoading === p._id ? (
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4 mr-2" />
                          )}
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      <div className="flex justify-center items-center gap-4 mt-6 cursor-pointer">
        <Button
          variant="outline"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </Button>

        <span className="text-lg font-medium">
          Page {currentPage} of {totalPages}
        </span>

        <Button
          variant="outline"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </Button>
      </div>

      {/* EDIT MODAL */}
      <Model
        open={openDialog}
        onOpenChange={setOpenDialog}
        onSubmit={handleUpdate}
        showConfirm
        showCancel
        title="Update Property"
      >
        <form className="space-y-4 mt-2">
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
            type="number"
            placeholder="Price"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
          />

          <Input
            placeholder="Address"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
          />
        </form>
      </Model>
    </div>
  );
}
