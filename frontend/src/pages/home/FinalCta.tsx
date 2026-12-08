import { Link } from "react-router-dom";

export default function FinalCta() {
  return (
    <section className="border-t border-white/5 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#1a1716] to-[#121214] px-6 py-14 text-center sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-2/3 -translate-x-1/2 rounded-full bg-[#d97757]/15 blur-3xl" />
          <h2 className="relative text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Stop repeating yourself to the AI.
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-gray-400">
            Set your instructions once and let Nerv AI remember them for you.
          </p>
          <Link
            to="/register"
            className="relative mt-8 inline-block rounded-xl bg-[#d97757] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#c96747]"
          >
            Sign up for free
          </Link>
        </div>
      </div>
    </section>
  );
}
