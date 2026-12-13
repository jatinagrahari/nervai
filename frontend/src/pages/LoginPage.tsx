import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../api/auth.api";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { LoginInput } from "../types/auth.types";
import { getErrorMessage } from "../utils/getErrorMessage";

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const navigate = useNavigate();

  const loginMutation = useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      navigate("/chat");
    },
  });

  const onSubmit: SubmitHandler<LoginInput> = (data) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0d0d0f] px-5 py-10 text-gray-200">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#17171a] p-7 sm:p-8">
        <Link to="/" className="text-lg font-semibold text-white">
          Nerv AI
        </Link>
        <h1 className="mt-6 text-2xl font-semibold text-white">Welcome back</h1>
        <p className="mt-1 text-sm text-gray-400">Log in to your account</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm text-gray-300"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email", { required: "email is required" })}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#d97757]"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">
                {errors.email?.message}
              </p>
            )}
          </div>
          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm text-gray-300"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              {...register("password", { required: "Password is required" })}
              placeholder="••••••••"
              className="w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-3 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-[#d97757]"
            />
            {errors.password && (
              <p className="text-sm text-red-600 mt-1">
                {errors.password?.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={loginMutation.isPending}
            className="block w-full rounded-lg bg-[#d97757] py-2.5 text-center text-sm font-medium text-white hover:bg-[#c96747] disabled:opacity-50 "
          >
            {loginMutation.isPending ? "Logging in ..." : "Log in"}
          </button>
          {loginMutation.error && (
            <p className="text-sm text-red-700 mt-1">
              {getErrorMessage(loginMutation.error)}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link to="/register" className="text-[#d97757] hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
