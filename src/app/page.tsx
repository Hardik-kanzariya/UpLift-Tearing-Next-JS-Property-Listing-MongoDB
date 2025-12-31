"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import API from "@/lib/axios";
import { useEffect, useState } from "react";
import { PropertyType } from "@/types/property.types";
import { FeatureCardProps } from "@/types/review.types";


export default function Home() {
  const [featured, setFeatured] = useState<PropertyType[]>([]);

  useEffect(() => {
    API.get("/properties").then((res) => {
      const approved: PropertyType[] = res.data.filter(
        (p: PropertyType) => p.isApproved
      );

      setFeatured(approved.slice(0, 3));
    });
  }, []);

  return (
    <section className="w-full bg-gray-50 font-sans">

      {/* ================= HERO SECTION ================= */}
      <div className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT TEXT */}
        <div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            Find Your <span className="text-blue-600">Dream Property</span>
          </h1>

          <p className="text-gray-600 mt-6 text-lg leading-relaxed">
            Explore verified properties, book appointments instantly, and manage your listings easily on PropertyHub.
          </p>

          <div className="flex gap-4 mt-10">
            <Button className="bg-blue-600 text-white px-8 py-3 text-lg hover:bg-blue-700" asChild>
              <Link href="/properties-list">Browse Properties</Link>
            </Button>

            <Button variant="outline" className="px-8 py-3 text-lg" asChild>
              <Link href="/login">Get Started</Link>
            </Button>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full h-96 rounded-2xl overflow-hidden shadow-xl">
          <Image
            src="/home.jpeg"
            alt="Property Banner"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* ================= FEATURES SECTION ================= */}
      <div className="bg-gray-100 py-20 border-t">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">

          <FeatureCard
            title="100% Verified Listings"
            desc="Only admin-approved properties appear on PropertyHub."
            icon="🏠"
          />

          <FeatureCard
            title="Book Appointments"
            desc="Schedule visits & send inquiries directly from the platform."
            icon="📅"
          />

          <FeatureCard
            title="Favourite Properties"
            desc="Save your favourite listings and view them anytime."
            icon="⭐"
          />
        </div>
      </div>

    </section>
  );
}

function FeatureCard({ title, desc, icon }: FeatureCardProps) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="font-bold text-xl mb-2">{title}</h3>
      <p className="text-gray-600">{desc}</p>
    </div>
  );
}
