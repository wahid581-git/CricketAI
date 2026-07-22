import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ROUTES } from "../utils/routes";
import { COLORS, FONT_DISPLAY, FONT_BODY } from "../theme";

const FIELD_LABEL_STYLE = {
  fontFamily: FONT_BODY,
  color: COLORS.muted,
};

function LoginForm() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function inputStyle(field) {
    return {
      fontFamily: FONT_BODY,
      backgroundColor: COLORS.bg2,
      borderColor: submitError ? COLORS.leather : COLORS.border,
      color: COLORS.ivory,
    };
  }

  async function handleSubmit(e) {
    e.preventDefault();

    setSubmitError("");
    setLoading(true);

    try {
      const result = await login(form);

      if (result.success) {
        navigate(ROUTES.DASHBOARD);
      } else {
        setSubmitError(result.message || "Invalid email or password.");
      }
    } catch (err) {
      setSubmitError(
        err.response?.data?.detail ||
          "Unable to login. Please try again."
      );
    }

    setLoading(false);
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 py-12"
      style={{
        background: `linear-gradient(180deg, ${COLORS.bg} 0%, ${COLORS.bg2} 100%)`,
      }}
    >
      <div
        className="w-full max-w-sm p-8 rounded-sm border"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
        }}
      >
        <h1
          className="text-3xl font-semibold text-center"
          style={{
            fontFamily: FONT_DISPLAY,
            color: COLORS.ivory,
          }}
        >
          Welcome Back
        </h1>

        <p
          className="mt-2 text-sm text-center"
          style={{
            fontFamily: FONT_BODY,
            color: COLORS.muted,
          }}
        >
          Sign in to continue your CricketAI journey.
        </p>

        <form
          onSubmit={handleSubmit}
          className="mt-8 flex flex-col gap-4"
        >
          <div>
            <label
              htmlFor="email"
              className="block text-xs tracking-wide uppercase mb-1.5"
              style={FIELD_LABEL_STYLE}
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-3 py-2.5 text-sm rounded-sm border outline-none"
              style={inputStyle("email")}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-xs tracking-wide uppercase mb-1.5"
              style={FIELD_LABEL_STYLE}
            >
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-3 py-2.5 text-sm rounded-sm border outline-none"
              style={inputStyle("password")}
            />
          </div>

          {submitError && (
            <p
              className="text-sm text-center"
              style={{
                fontFamily: FONT_BODY,
                color: COLORS.leather,
              }}
            >
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full py-2.5 text-sm font-medium rounded-sm disabled:opacity-60"
            style={{
              fontFamily: FONT_BODY,
              backgroundColor: COLORS.gold,
              color: COLORS.bg,
            }}
          >
            {loading ? "Signing in..." : "Login"}
          </button>
        </form>

        <p
          className="mt-6 text-sm text-center"
          style={{
            fontFamily: FONT_BODY,
            color: COLORS.muted,
          }}
        >
          Don't have an account?{" "}
          <Link
            to={ROUTES.REGISTER}
            style={{ color: COLORS.gold }}
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginForm;
