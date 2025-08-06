import Link from "next/link";
import { createClient } from "../../supabase/server";
import { Button } from "./ui/button";

export default async function Navbar() {
  const supabase = createClient();

  const {
    data: { user },
  } = await (await supabase).auth.getUser();

  return (
    <header className="sticky top-0 isolate z-50 backdrop-blur-md bg-white/80 border-b border-gray-100">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="transition-all duration-300 hover:scale-105">
          <div className="flex items-center gap-2">
            <img
              src="somebots.png" // or use a remote URL
              alt="S"
              className="w-8 h-8 rounded-sm object-cover"
            />
            <p className="font-bold text-xl gradient-text">Somebots</p>
          </div>
        </Link>
        <div className="flex items-center gap-6">
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="text-gray-600 hover:text-gray-900 transition-all duration-300 font-medium"
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard"
                className="gradient-bg rounded-xl px-6 py-2.5 text-white font-semibold transition-all duration-300 hover:scale-105 neon-glow"
              >
                Live Rooms
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="text-gray-600 hover:text-gray-900 transition-all duration-300 font-medium"
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                className="gradient-bg rounded-xl px-6 py-2.5 text-white font-semibold transition-all duration-300 hover:scale-105 neon-glow"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
