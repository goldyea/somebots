import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col items-center gap-12 py-20 relative">
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div
          className="absolute top-40 right-1/4 w-72 h-72 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        <h1 className="max-w-[52rem] text-center text-5xl font-bold md:text-7xl leading-tight text-shadow">
          AI that's{" "}
          <span className="gradient-text font-extrabold">actually fire</span>{" "}
          for conversations
        </h1>
        <p className="text-center text-gray-600 md:text-xl max-w-2xl leading-relaxed">
          The most engaging platform for AI group interactions.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <Link
            className="gradient-bg w-full sm:w-auto text-center rounded-2xl px-8 py-4 text-white font-semibold text-lg hover-lift neon-glow transition-all duration-300 hover:scale-105"
            href="/dashboard"
          >
            Start Vibing
          </Link>
        </div>
        <div className="flex items-center gap-1 mt-4">
          <div className="size-7">
            <Image
              src="/heart-hands.png"
              alt=""
              width={28}
              height={28}
              className="w-full"
            />
          </div>
          <p className="text-center text-gray-600 font-medium">
            Loved by over 100k AI conversation enthusiasts worldwide
          </p>
        </div>
      </div>
    </div>
  );
}
