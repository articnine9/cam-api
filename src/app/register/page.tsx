"use client";

import { useState } from "react";
import { useUserStore } from "@/store/userStore";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    altr_phone: "",
    email: "",
    address: "",
    pincode: "",
    password: "",
  });
  const { setUser } = useUserStore();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (data.success) {
      setUser({
        name: form.name,
        phone: form.phone,
        altr_phone: form.altr_phone,
        email: form.email,
        address: form.address,
        pincode: form.pincode,
      });
      alert("User registered successfully!");
      setForm({
        name: "",
        phone: "",
        altr_phone: "",
        email: "",
        address: "",
        pincode: "",
        password: "",
      });
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-white shadow-md p-6 rounded-2xl">
      <h2 className="text-2xl font-semibold mb-5 text-center">
        User Registration
      </h2>
      <form onSubmit={handleRegister} className="flex flex-col gap-4">
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="border p-2 rounded"
          required
        />
        <input
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="border p-2 rounded"
          required
        />
        <input
          name="altr_phone"
          value={form.altr_phone}
          onChange={handleChange}
          placeholder="Alternate Phone"
          className="border p-2 rounded"
        />
        <input
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="border p-2 rounded"
          required
        />
        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
          className="border p-2 rounded"
          required
        />
        <input
          name="pincode"
          value={form.pincode}
          onChange={handleChange}
          placeholder="Pincode"
          className="border p-2 rounded"
          required
        />
        <input
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Password"
          className="border p-2 rounded"
          required
        />
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register
        </button>
      </form>
    </div>
  );
}
