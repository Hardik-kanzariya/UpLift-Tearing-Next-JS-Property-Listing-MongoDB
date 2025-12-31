"use client";

import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";

type ProfileCardProps = {
  title?: string;
  user: any;
  onUpdate: (data: { username: string }) => Promise<void>;
  showEmail?: boolean;
  showCreatedAt?: boolean;
  avatarSrc?: string;
};

export default function ProfileCard({
  title = "My Profile",
  user,
  onUpdate,
  showEmail = true,
  showCreatedAt = true,
  avatarSrc = "/user-profile.jpeg",
}: ProfileCardProps) {
  const [profile, setProfile] = useState({
    username: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setProfile({
        username: user.username || "",
        email: user.email || "",
      });
    }
  }, [user]);

  const handleUpdate = async () => {
    try {
      setLoading(true);
      await onUpdate({ username: profile.username });
      toast.success("Profile updated successfully!");
    } catch (e: any) {
      toast.error(e?.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-semibold mb-6"> {title}</h1>

      <div className="bg-white shadow-lg rounded-xl p-6 space-y-6">
        {/* Avatar */}
        <div className="flex justify-center">
          <img
            src={avatarSrc}
            onError={(e) => (e.currentTarget.src = "/user-profile.jpeg")}
            alt="Profile"
            className="w-28 h-28 rounded-full object-cover border transition-transform duration-500 hover:scale-110"
          />
        </div>

        {/* Fields */}
        <div className="space-y-4">
          <label className="text-sm font-medium">Username</label>
          <Input
            value={profile.username}
            onChange={(e) =>
              setProfile({ ...profile, username: e.target.value })
            }
          />

          {showEmail && (
            <>
              <label className="text-sm font-medium">Email</label>
              <Input
                value={profile.email}
                disabled
                className="bg-gray-100 cursor-not-allowed"
              />
            </>
          )}
        </div>

        {showCreatedAt && (
          <>
            <div className="border-t" />
            <div className="text-center text-sm text-gray-500">
              Member since:{" "}
              <span className="font-medium">
                {user?.createdAt
                  ? new Date(user.createdAt).toISOString().slice(0, 10)
                  : "N/A"}
              </span>
            </div>
          </>
        )}

        <Button
          className="w-full bg-blue-600 hover:bg-blue-700"
          onClick={handleUpdate}
          disabled={loading}
        >
          {loading ? "Updating..." : "Update Profile"}
        </Button>
      </div>
    </div>
  );
}
