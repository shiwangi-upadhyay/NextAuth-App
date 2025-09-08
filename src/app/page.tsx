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

  function signOut(arg0: { callbackUrl: string; }): void {
    nextAuthSignOut(arg0);
  }
  return (
    <div>
      <h1>Home Page</h1>
      {session ? (
        <>
          <p>
            Welcome, {session.user?.name || session.user?.email}!
          </p>
          <button onClick={() => signOut({ callbackUrl: "/" })}>Sign Out</button>
        </>
      ) : (
        <div>
          <p>You are not signed in.</p>
        <a href="/signUp">Sign Up</a>

        </div>
        
      )}
    </div>
  );
}