"use client";

import { useEffect } from "react";
import { useProperty } from "@/context/PropertyContext";
import { Button } from "@/components/ui/button";
import { Calendar, Clock } from "lucide-react";

export default function AppointmentsPage() {
  const { myAppointments, fetchMyAppointments } = useProperty();

  useEffect(() => {
    fetchMyAppointments();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">My Appointments</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {myAppointments.length === 0 ? (
          <p className="text-gray-500">No appointments found.</p>
        ) : (
          myAppointments.map((app: any) => (
            <div
              key={app._id}
              className="bg-white shadow-md rounded-xl border border-gray-200 hover:shadow-lg transition p-5"
            >
              {/* DATE & TIME */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2 text-blue-700">
                  <Calendar size={18} />
                  <span className="font-medium">{app.day}</span>
                </div>

                <div className="flex items-center gap-2 text-blue-700">
                  <Clock size={18} />
                  <span className="font-medium">{app.slot}</span>
                </div>
              </div>

              {/* PROPERTY + OWNER */}
              <div className="flex items-start gap-4 mb-4">
                {/* Property Image */}
                <img
                  src={app.propertyId?.profileImage || "/placeholder-img.png"}
                  onError={(e) =>
                    (e.currentTarget.src = "/placeholder-img.png")
                  }
                  className="w-16 h-16 rounded-lg object-cover border"
                />

                <div className="flex-1">
                  <p className="font-semibold text-lg">
                    {app.propertyId?.title}
                  </p>
                  <p className="text-sm text-gray-600">
                    {app.propertyId?.address}
                  </p>

                  {/* OWNER DETAILS */}
                  <div className="flex items-center gap-3 mt-4 p-2 bg-gray-50 rounded-lg border">
                    <img
                      src={
                        app.propertyId?.ownerId?.profileImage ||
                        "/user-profile.jpeg"
                      }
                      onError={(e) =>
                        (e.currentTarget.src = "/user-profile.jpeg")
                      }
                      className="w-10 h-10 rounded-full object-cover border"
                    />

                    <div>
                      <p className="font-medium text-gray-900">
                        {app.propertyId?.ownerId?.username}
                      </p>
                      <p className="text-xs text-gray-500">
                        {app.propertyId?.ownerId?.email}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex justify-end gap-4">
                <button className="text-red-600 font-medium hover:underline">
                  Cancel
                </button>

                <Button className="bg-blue-600 hover:bg-blue-700 px-5">
                  View Details
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
