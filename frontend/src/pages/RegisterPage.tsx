import { Link } from "react-router-dom";

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0d0d0f] px-5 py-10 text-gray-200">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#17171a] p-7 sm:p-8">
        <Link to="/" className="text-lg font-semibold text-white">
          Nerv AI
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-white">Create your account</h1>
        <p className="mt-1 text-sm text-gray-400">Start using Nerv AI</p>

        <form className="mt-6 space-y-4">
          <div>
            <label htmlFor="fullName" className="mb-1.5 block text-sm text-gray-300">
              Full name
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Your name"
              className="w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#d97757]"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm text-gray-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#d97757]"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm text-gray-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#d97757]"
            />
          </div>
          <Link
            to="/chat"
            className="block w-full rounded-lg bg-[#d97757] py-2.5 text-center text-sm font-medium text-white hover:bg-[#c96747]"
          >
            Sign up
          </Link>
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link to="/login" className="text-[#d97757] hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
