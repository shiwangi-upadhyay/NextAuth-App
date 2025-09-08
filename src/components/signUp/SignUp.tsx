"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function SignUp() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const data = await res.json();
    if (res.ok) {
      router.push("/signIn");
    } else {
      setError(data.message);
    }
  }

  return (
    <div className="bg-white flex flex-col items-center justify-center min-h-screen py-2">
          <h1 className="text-black text-2xl font-bold">Sign Up Page</h1>
          <p className="text-gray-500">This is the sign up page.</p>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col items-center justify-center space-y-4 mt-4 w-full max-w-sm"
          >
            <label className="w-full text-black">
              Name:
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                required
                className="w-full text-gray-500 border border-gray-300 p-2 rounded-md mt-1"
              />
            </label>

            <label className="w-full text-black">
              Email:
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                required
                className="w-full text-gray-500 border border-gray-300 p-2 rounded-md mt-1"
              />
            </label>
            <label className="w-full text-black">
              Password:
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                required
                className="w-full text-gray-500 border border-gray-300 p-2 rounded-md mt-1"
              />
            </label>
            <button
              type="submit"
              className="bg-black text-white py-2 rounded w-full hover:bg-[#2f2f2f] transition"
            >
              Sign Up
            </button>
            {error && <p style={{ color: "red" }}>{error}</p>}
          </form>
        </div>
  );
}
