import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-lg font-semibold text-white">Nerv AI</p>
          <p className="mt-1 text-sm text-gray-500">
            The AI chat that remembers your instructions for the whole conversation.
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          <Link to="/about" className="text-sm text-gray-400 transition-colors hover:text-white">
            About
          </Link>
          <a href="#" className="text-sm text-gray-400 transition-colors hover:text-white">
            Privacy Policy
          </a>
          <a href="#" className="text-sm text-gray-400 transition-colors hover:text-white">
            Terms of Use
          </a>
        </nav>
      </div>
      <div className="border-t border-white/5">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-gray-600">
          © {new Date().getFullYear()} Nerv AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
