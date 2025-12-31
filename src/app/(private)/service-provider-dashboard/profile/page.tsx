"use client";

import { useAuth } from "@/context/AuthContext";
import ProfileCard from "@/app/Components/profile/ProfileCard";

export default function ProviderProfilePage() {
  const { user, updateProfile } = useAuth();


  function handleUpdate(data: { username: string; }): Promise<void> {
    throw new Error("Function not implemented.");
  }


  return (
    <ProfileCard
      title="Service Provider Profile"
      user={user}
      onUpdate={handleUpdate}
      avatarSrc="/user-profile.jpeg"
    />
  );
}
