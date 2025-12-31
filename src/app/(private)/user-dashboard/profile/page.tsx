"use client";

import { useAuth } from "@/context/AuthContext";
import ProfileCard from "@/app/Components/profile/ProfileCard";

export default function UserProfilePage() {
  const { user, updateProfile } = useAuth();

    function handleUpdate(data: { username: string; }): Promise<void> {
    throw new Error("Function not implemented.");
  }

  return (
    <ProfileCard
      title="My Profile"
      user={user}
      onUpdate={handleUpdate}
    />
  );
}
