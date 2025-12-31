"use client";

import { useAuth } from "@/context/AuthContext";
import ProfileCard from "@/app/Components/profile/ProfileCard";

export default function AdminProfilePage() {
  const { user, updateProfile } = useAuth();

  function handleUpdate(data: { username: string; }): Promise<void> {
    throw new Error("Function not implemented.");
  }

  return (
    <ProfileCard
      title="Admin Profile"
      user={user}
      onUpdate={handleUpdate}
      showEmail={true}
      avatarSrc="/user-profile.jpeg"
    />
  );
}
