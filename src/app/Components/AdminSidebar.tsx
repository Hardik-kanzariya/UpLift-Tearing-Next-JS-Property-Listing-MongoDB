"use client";

import { useState } from "react";
import { useProperty } from "@/context/PropertyContext";
import Model from "@/app/common/Model";
import { Input } from "@/components/ui/input";
import { toast } from "react-toastify";

import { AdminPropertyType, AdminEditForm } from "@/types/auth.types";
import { useRouter } from "next/navigation";
import { CircleUserRound, LayoutDashboard, SquarePen, Trash } from "lucide-react";

export default function AdminSidebar() {
  const {
    properties,
    createProperty,
    editProperty,
    removeProperty,
    toggleApprove,
  } = useProperty();

  const router = useRouter();

  /* ---------------- STATES ------------------- */
  const [addOpen, setAddOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [selected, setSelected] = useState<AdminPropertyType | null>(null);

  /* NEW ADD FORM */
  const [newData, setNewData] = useState({
    title: "",
    description: "",
    price: "",
    address: "",
    image: null as File | null,
  });

  /* EDIT FORM */
  const [editForm, setEditForm] = useState<AdminEditForm>({
    title: "",
    description: "",
    price: "",
    address: "",
  });

  /* ================= ADD PROPERTY ================= */
  const handleAdd = async () => {
    try {
      await createProperty({ ...newData }, newData.image || undefined);
      toast.success("Property Added!");

      setNewData({
        title: "",
        description: "",
        price: "",
        address: "",
        image: null,
      });

      setAddOpen(false);
    } catch {
      toast.error("Failed to add property");
    }
  };

  /* ================= OPEN EDIT MODAL =============== */
  const openEditModal = (p: AdminPropertyType) => {
    setSelected(p);
    setEditForm({
      title: p.title,
      description: p.description ?? "",
      price: p.price.toString(),
      address: p.address,
    });
    setEditOpen(true);
  };

  /* ================= UPDATE PROPERTY ================= */
  const handleEdit = async () => {
    if (!selected) return;

    const fd = new FormData();
    fd.append("title", editForm.title);
    fd.append("description", editForm.description);
    fd.append("price", editForm.price);
    fd.append("address", editForm.address);

    try {
      await editProperty(selected._id, fd);
      toast.success("Updated!");
      setEditOpen(false);
    } catch {
      toast.error("Failed to update property");
    }
  };

  /* ================= DELETE PROPERTY ================= */
  const handleDelete = async () => {
    if (!selected) return;

    try {
      await removeProperty(selected._id);
      toast.success("Deleted!");
      setDeleteOpen(false);
    } catch {
      toast.error("Delete failed");
    }
  };

  /* ================= APPROVE / UNAPPROVED ================= */
  const handleToggle = async () => {
    if (!selected) return;

    try {
      await toggleApprove(selected._id);

      if (selected.isApproved) {
        toast.info("Property Unapproved");
      } else {
        toast.success("Property Approved");
      }
    } catch {
      toast.error("Failed to change status");
    }
  };

  return (
    <div className="w-64 h-screen bg-white p-6 space-y-6 sticky top-0">
      <h2 className="text-xl font-bold flex items-center gap-2 cursor-pointer"> <LayoutDashboard /> Admin Dashboard</h2>

      {/* EDIT BTN */}
      <button
        onClick={() => {
          if (properties.length === 0)
            return toast.info("No properties available!");
          openEditModal(properties[0]);
        }}
        className="flex items-center gap-2 w-full text-left hover:text-blue-600"
      >
        <SquarePen />  Edit Property
      </button>

      {/* APPROVE / UNAPPROVED BTN */}
      <button
        onClick={() => {
          if (properties.length === 0)
            return toast.info("No properties available!");

          setSelected(properties[0]);
          handleToggle();
        }}
        className="block w-full text-left hover:text-green-600"
      >
        ✔️ Approve / Unapproved
      </button>

      {/* DELETE BTN */}
      <button
        onClick={() => {
          if (properties.length === 0)
            return toast.info("No properties available!");

          setSelected(properties[0]);
          setDeleteOpen(true);
        }}
        className="flex items-center gap-2 w-full text-left hover:text-red-600"
      >
        <Trash /> Delete Property
      </button>

      {/* PROFILE */}
      <button
        onClick={() => router.push("/admin-dashboard/profile")}
        className="flex items-center gap-2 w-full text-left hover:text-purple-600"
      >
        <CircleUserRound /> My Profile
      </button>

      {/* ===================== ADD MODAL ====================== */}
      <Model
        open={addOpen}
        onOpenChange={setAddOpen}
        onSubmit={handleAdd}
        showConfirm
        showCancel
        title="Add Property"
      >
        <div className="space-y-4">
          <Input
            placeholder="Title"
            value={newData.title}
            onChange={(e) => setNewData({ ...newData, title: e.target.value })}
          />
          <Input
            placeholder="Description"
            value={newData.description}
            onChange={(e) =>
              setNewData({ ...newData, description: e.target.value })
            }
          />
          <Input
            type="number"
            placeholder="Price"
            value={newData.price}
            onChange={(e) => setNewData({ ...newData, price: e.target.value })}
          />
          <Input
            placeholder="Address"
            value={newData.address}
            onChange={(e) =>
              setNewData({ ...newData, address: e.target.value })
            }
          />

          <Input
            type="file"
            accept="image/*"
            onChange={(e) =>
              setNewData({
                ...newData,
                image: e.target.files?.[0] || null,
              })
            }
          />
        </div>
      </Model>

      {/* ===================== EDIT MODAL ====================== */}
      <Model
        open={editOpen}
        onOpenChange={setEditOpen}
        onSubmit={handleEdit}
        showConfirm
        showCancel
        title="Edit Property"
      >
        <div className="space-y-4">
          <Input
            placeholder="Title"
            value={editForm.title}
            onChange={(e) =>
              setEditForm({ ...editForm, title: e.target.value })
            }
          />
          <Input
            placeholder="Description"
            value={editForm.description}
            onChange={(e) =>
              setEditForm({ ...editForm, description: e.target.value })
            }
          />
          <Input
            type="number"
            placeholder="Price"
            value={editForm.price}
            onChange={(e) =>
              setEditForm({ ...editForm, price: e.target.value })
            }
          />
          <Input
            placeholder="Address"
            value={editForm.address}
            onChange={(e) =>
              setEditForm({ ...editForm, address: e.target.value })
            }
          />
        </div>
      </Model>

      {/* ===================== DELETE MODAL ====================== */}
      <Model
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onSubmit={handleDelete}
        showConfirm
        showCancel
        title="Delete Property"
      >
        <p>Are you sure you want to delete this property?</p>
      </Model>
    </div>
  );
}
