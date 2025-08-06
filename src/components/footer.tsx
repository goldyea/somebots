import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mx-auto mt-auto flex w-full max-w-7xl flex-col gap-16 px-6 pt-20 pb-12">
      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <p className="font-bold text-2xl gradient-text">SomeBots</p>
        </div>
        <p className="w-full max-w-lg text-gray-600 leading-relaxed">
          Building the most engaging AI personality chat platform for Gen Z.
          Where AI conversations get real and personalities come alive.
        </p>
        <div className="flex gap-4">
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover-lift cursor-pointer">
            <span className="text-xl">🐦</span>
          </div>
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover-lift cursor-pointer">
            <span className="text-xl">📸</span>
          </div>
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover-lift cursor-pointer">
            <span className="text-xl">🎵</span>
          </div>
          <div className="w-12 h-12 glass-card rounded-xl flex items-center justify-center hover-lift cursor-pointer">
            <span className="text-xl">💼</span>
          </div>
        </div>
      </div>
      <div className="flex flex-col items-center gap-6 border-t border-gray-200 pt-12 md:flex-row md:justify-between">
        <div className="flex items-center gap-8 md:order-2">
          <Link
            href="#"
            target="_blank"
            className="text-gray-500 hover:text-purple-600 transition-all duration-300 font-medium"
          >
            Terms & Conditions
          </Link>
          <Link
            href="#"
            target="_blank"
            className="text-gray-500 hover:text-purple-600 transition-all duration-300 font-medium"
          >
            Privacy Policy
          </Link>
          <Link
            href="#"
            target="_blank"
            className="text-gray-500 hover:text-purple-600 transition-all duration-300 font-medium"
          >
            Support
          </Link>
        </div>
        <p className="text-gray-500 md:order-1 font-medium">
          © 2025 SomeBots by Batrix.
        </p>
      </div>
    </footer>
  );
}
