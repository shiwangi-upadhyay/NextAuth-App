"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { signOut as nextAuthSignOut } from "next-auth/react";

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/");
    }
  }, [status, router]);

  if (status === "loading") return <div>Loading...</div>;

  function signOut(arg0: { callbackUrl: string }): void {
    nextAuthSignOut(arg0);
  }
  return (
    <div className="bg-white flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-black text-2xl font-bold ">Home Page</h1>
      {session ? (
        <div className="flex flex-col items-center">
          <p className="text-gray-500 mb-4">
            Welcome, {session.user?.name || session.user?.email}!
          </p>
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="bg-black text-white px-6 py-2 rounded hover:bg-[#2f2f2f] transition"
          >
            Sign Out
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center">
          <p className="text-gray-500 mb-4">You are not signed in.</p>
          <div className="space-x-4">
            <a
              href="/signUp"
              className="bg-black text-white px-6 py-2 rounded hover:bg-[#2f2f2f] transition"
            >
              Sign Up
            </a>
            <a
              href="/signIn"
              className="bg-black text-white px-6 py-2 rounded hover:bg-[#2f2f2f] transition"
            >
              Sign In
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
