"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PropertyCard({ p, children }: any) {
  return (
    <Card className="shadow-md hover:shadow-xl transition-all duration-300">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{p.title}</CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        <p className="text-gray-700">{p.description}</p>
        <p className="text-sm text-gray-500">Address: {p.address}</p>
        <p className="font-semibold">₹ {p.price}</p>

        <p className="mt-1">
          Status:
          {p.isApproved ? (
            <span className="text-green-600 font-semibold ml-2">Approved</span>
          ) : (
            <span className="text-yellow-600 font-semibold ml-2">Pending</span>
          )}
        </p>

        {children}
      </CardContent>
    </Card>
  );
}
