"use client";

import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DashboardPage() {
  const { user, setUser } = useUserStore();
  const router = useRouter();

  // If not logged in, redirect back to login
  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) return null;

  const handleLogout = () => {
    setUser(null);
    router.push("/login");
  };

  return (
    <div className="max-w-2xl mx-auto mt-10 bg-white p-6 shadow rounded-2xl">
      <h2 className="text-2xl font-semibold mb-4">Welcome, {user.name} 👋</h2>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>Phone:</strong> {user.phone}
      </p>
      <p>
        <strong>Alternate Phone:</strong> {user.altr_phone || "—"}
      </p>
      <p>
        <strong>Address:</strong> {user.address}
      </p>
      <p>
        <strong>Pincode:</strong> {user.pincode}
      </p>

      <button
        onClick={handleLogout}
        className="mt-6 bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
      >
        Logout
      </button>
    </div>
  );
}
