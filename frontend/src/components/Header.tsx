import { useState } from "react";
import { Link } from "react-router-dom";
import { useCurrentUser } from "../hooks/useCurrentUser";
import { useLogout } from "../hooks/useLogout";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { data: user } = useCurrentUser();
  const { mutate: logout, isPending } = useLogout();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d0d0f]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <Link
          to="/"
          className="text-lg font-semibold tracking-tight text-white"
        >
          Nerv AI
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <a
            href="#how-it-works"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            How it works
          </a>
          <a
            href="#features"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            Features
          </a>
          <a
            href="#faq"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            FAQ
          </a>
          <Link
            to="/about"
            className="text-sm text-gray-400 transition-colors hover:text-white"
          >
            About
          </Link>
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <button
              className="rounded-lg bg-[#d97757] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#c96747] cursor-pointer disabled:opacity-50"
              onClick={() => logout()}
              disabled={isPending}
            >
              {isPending ? "Logging out ..." : "Logout"}
            </button>
          ) : (
            <div>
              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                Log in
              </Link>
              <Link to="/register">Sign up</Link>
            </div>
          )}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-gray-300 hover:bg-white/5 md:hidden"
        >
          {menuOpen ? (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          ) : (
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-white/10 px-5 py-3 md:hidden">
          <a
            href="#how-it-works"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            How it works
          </a>
          <a
            href="#features"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            Features
          </a>
          <a
            href="#faq"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            FAQ
          </a>
          <Link
            to="/about"
            onClick={() => setMenuOpen(false)}
            className="rounded-lg px-3 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            About
          </Link>
          <div className="mt-2 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
            {user ? (
              <button
                className="rounded-lg bg-[#d97757] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#c96747] cursor-pointer disabled:opacity-50"
                onClick={() => logout()}
                disabled={isPending}
              >
                {isPending ? "Logging out ..." : "Logout"}
              </button>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg border border-white/15 py-2.5 text-center text-sm font-medium text-gray-200 hover:bg-white/5"
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg bg-[#d97757] py-2.5 text-center text-sm font-medium text-white hover:bg-[#c96747]"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
