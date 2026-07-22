import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../components/auth/AuthLayout";
import AuthInput from "../components/auth/AuthInput";
import PasswordInput from "../components/auth/PasswordInput";
import AuthSelect from "../components/auth/AuthSelect";
import AuthButton from "../components/auth/AuthButton";

import { useAuth } from "../hooks/useAuth";
import {
  PLAYING_ROLES,
  SKILL_LEVELS,
} from "../utils/constants";

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    playingRole: PLAYING_ROLES[0],
    skillLevel: SKILL_LEVELS[0],
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("Please enter your full name.");
      return;
    }

    if (!form.email.trim()) {
      alert("Please enter your email.");
      return;
    }

    if (!form.password) {
      alert("Please enter a password.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const result = await register({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        playingRole: form.playingRole,
        skillLevel: form.skillLevel,
      });

      if (!result.success) {
        alert(result.message || "Registration failed.");
        return;
      }

      // Ensure a new token was actually returned
      if (!localStorage.getItem("token")) {
        alert("Registration succeeded, but no authentication token was received.");
        return;
      }

      navigate("/dashboard", { replace: true });
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Start your CricketAI journey today."
    >
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthInput
          label="Full Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
        />

        <AuthInput
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
        />

        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Create a password"
          required
        />

        <PasswordInput
          label="Confirm Password"
          name="confirmPassword"
          value={form.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
          required
        />

        <AuthSelect
          label="Playing Role"
          name="playingRole"
          value={form.playingRole}
          onChange={handleChange}
          options={PLAYING_ROLES}
        />

        <AuthSelect
          label="Skill Level"
          name="skillLevel"
          value={form.skillLevel}
          onChange={handleChange}
          options={SKILL_LEVELS}
        />

        <AuthButton loading={loading}>
          {loading ? "Creating Account..." : "Create Account"}
        </AuthButton>

        <p className="text-center text-sm text-slate-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-yellow-400 hover:text-yellow-300"
          >
            Sign In
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
