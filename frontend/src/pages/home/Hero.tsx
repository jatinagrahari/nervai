import { Link } from "react-router-dom";
import HeroMock from "./HeroMock";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[#d97757]/10 via-transparent to-transparent" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 sm:py-24 lg:grid-cols-2 lg:gap-10">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-gray-400">
            <span className="h-1.5 w-1.5 rounded-full bg-[#d97757]" />
            Your instructions, always remembered
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
            The AI that remembers your instructions for the whole chat.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg lg:mx-0">
            Set your rules once. Nerv AI keeps them active in every message, and helps you save tokens along the
            way.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <Link
              to="/register"
              className="rounded-xl bg-[#d97757] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c96747]"
            >
              Sign up for free
            </Link>
            <Link
              to="/login"
              className="rounded-xl border border-white/15 px-6 py-3 text-sm font-medium text-gray-200 transition-colors hover:bg-white/5"
            >
              Log in
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-[#d97757]/20 blur-3xl" />
          <HeroMock />
        </div>
      </div>
    </section>
  );
}
