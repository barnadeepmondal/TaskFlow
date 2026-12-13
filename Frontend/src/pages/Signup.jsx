
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  Eye,
  EyeOff,
  ListTodo,
  ArrowRight,
} from "lucide-react";

import { register } from "../api/authApi.js";

import {
  createUser,
  setLoading,
  setError,
  clearError,
} from "../redux/authSlice.js";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector(
    (state) => state.auth
  );

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const update = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();

    dispatch(clearError());

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword
    ) {
      dispatch(setError("Please fill in all fields."));
      return;
    }

    if (form.password !== form.confirmPassword) {
      dispatch(setError("Passwords do not match."));
      return;
    }

    try {
      dispatch(setLoading(true));

      const res = await register({
        name: form.name,
        email: form.email,
        password: form.password,
      });

      dispatch(createUser(res.data.user));

      navigate("/login");
    } catch (err) {
      dispatch(
        setError(
          err.response?.data?.message ||
          "Unable to create account."
        )
      );
    } finally {
      dispatch(setLoading(false));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-neutral-50 px-4 py-10">

      <div className="w-full max-w-md">

        {/* BRAND */}
        <div className="mb-7 flex flex-col items-center text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-neutral-900 text-white shadow-lg">
            <ListTodo size={28} />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-neutral-900">
            TaskFlow
          </h1>

          <p className="mt-1 text-sm text-neutral-500">
            Make every day productive.
          </p>
        </div>

        {/* SIGNUP CARD */}
        <div className="rounded-3xl border border-neutral-200 bg-white p-7 shadow-sm sm:p-9">

          <div className="mb-7">
            <h2 className="text-2xl font-bold text-neutral-900">
              Create your account
            </h2>

            <p className="mt-2 text-sm text-neutral-500">
              Get started and organize your day.
            </p>
          </div>

          <form onSubmit={submit} className="space-y-4">

            {/* NAME */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Enter your full name"
                autoComplete="name"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:bg-white focus:ring-2 focus:ring-neutral-100"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="name@example.com"
                autoComplete="email"
                className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:bg-white focus:ring-2 focus:ring-neutral-100"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={form.password}
                  onChange={update}
                  placeholder="Create a password"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 pr-12 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:bg-white focus:ring-2 focus:ring-neutral-100"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-neutral-900"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-neutral-700">
                Confirm Password
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={update}
                  placeholder="Confirm your password"
                  autoComplete="new-password"
                  className="w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3.5 pr-12 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-500 focus:bg-white focus:ring-2 focus:ring-neutral-100"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-neutral-900"
                  aria-label={
                    showConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* ERROR */}
            {error && (
              <p className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {typeof error === "string"
                  ? error
                  : error.message || "Unable to create account."}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-neutral-900 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating Account..." : "Create Account"}

              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          {/* LOGIN LINK */}
          <div className="mt-6 border-t border-neutral-100 pt-6 text-center">
            <p className="text-sm text-neutral-500">
              Already have an account?

              <Link
                to="/login"
                className="ml-1 font-semibold text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition hover:decoration-neutral-900"
              >
                Sign In
              </Link>
            </p>
          </div>

        </div>

        <p className="mt-6 text-center text-xs text-neutral-400">
          © {new Date().getFullYear()} TaskFlow. All rights reserved.
        </p>

      </div>
    </div>
  );
};

export default Signup;
