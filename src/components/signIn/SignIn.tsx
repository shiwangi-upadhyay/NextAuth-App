"use client";
import React, { FormEvent } from "react";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation"; // <-- use next/navigation!
import { FcGoogle } from "react-icons/fc";
import { FaGithub } from "react-icons/fa";

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter(); // <-- useRouter from next/navigation

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });
    if (res?.error) {
      setError(res.error);
    } else {
      router.push("/"); // <-- SPA navigation
    }
  }

  return (
    <div className="bg-white flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-black text-2xl font-bold">Sign In Page</h1>
      <p className="text-gray-500">This is the sign in page.</p>
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center justify-center space-y-4 mt-4 w-full max-w-sm"
      >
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
          Sign In
        </button>
        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <div className="flex flex-col items-center  justify-center mt-4 gap-4">
        <button
          onClick={() => signIn("github", { callbackUrl: "/" })}
          className="text-black py-2 px-4 hover:bg-gray-100 ease-in-out transition border-2 border-gray-400 rounded-4xl items-center"
        >
          <FaGithub className="inline-block mr-2 h-5 w-5" />
          Sign In with GitHub
        </button>
        <button
          onClick={() => signIn("google", { callbackUrl: "/" })}
          className="text-black py-2 px-4 hover:bg-gray-100 ease-in-out transition border-2 border-gray-400 rounded-4xl items-center"
        >
          <FcGoogle className="inline-block mr-2 h-5 w-5" />
          Sign In with Google
        </button>
      </div>

      <a 
      href="/signUp"
      className="text-black mt-4"
      >
        Don't have an account? <span className=" hover:text-blue-400 transition ease-in-out">Sign Up</span></a>
    </div>
  );
};

export default SignIn;