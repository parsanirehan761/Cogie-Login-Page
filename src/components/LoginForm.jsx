import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import InputField from "./InputField.jsx";
import GoogleButton from "./GoogleButton.jsx";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginForm({ mode, onNavigate }) {
  const [values, setValues] = useState({ email: "", password: "", confirmPassword: "" });
  const [remember, setRemember] = useState(false);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field) {
    return (event) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
      setErrors((current) => ({ ...current, [field]: "" }));
      setFeedback("");
    };
  }

  function handleSubmit(event) {
    event.preventDefault();
    setFeedback("");
    const nextErrors = {};
    if (!values.email.trim()) nextErrors.email = "Email is required.";
    else if (!emailPattern.test(values.email.trim())) nextErrors.email = "Enter a valid email address.";
    if (mode !== "forgot" && !values.password) nextErrors.password = "Password is required.";
    if (mode === "signup" && values.password.length < 8) {
      nextErrors.password = "Use at least 8 characters.";
    }
    if (mode === "signup" && values.confirmPassword !== values.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setFeedback(
        mode === "forgot"
          ? "If an account exists for this email, reset instructions will be sent."
          : mode === "signup"
            ? "Your demo account is ready. Authentication is not connected."
            : "Demo sign-in complete. No credentials were stored.",
      );
    }, 850);
  }

  const isForgot = mode === "forgot";
  const isSignup = mode === "signup";
  const title = isForgot ? "Forgot Password" : isSignup ? "Create Account" : "Welcome Back";
  const subtitle = isForgot
    ? "Enter your email and we'll help you reset your password"
    : isSignup
      ? "Create an account to get started"
      : "Enter your email and password to access your account";

  return (
    <motion.section
      className="auth-content"
      initial={{ y: 13, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: 0.08 }}
      aria-labelledby="auth-title"
    >
      <div className="form-heading">
        <h1 id="auth-title">{title}</h1>
        <p>{subtitle}</p>
      </div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <InputField
          id="email"
          label="Email"
          placeholder="Enter your email"
          type="email"
          value={values.email}
          onChange={update("email")}
          autoComplete="email"
          error={errors.email}
        />
        {!isForgot && (
          <InputField
            id="password"
            label="Password"
            placeholder="Enter your password"
            type="password"
            value={values.password}
            onChange={update("password")}
            autoComplete={isSignup ? "new-password" : "current-password"}
            error={errors.password}
          />
        )}
        {isSignup && (
          <InputField
            id="confirmPassword"
            label="Confirm Password"
            placeholder="Confirm your password"
            type="password"
            value={values.confirmPassword}
            onChange={update("confirmPassword")}
            autoComplete="new-password"
            error={errors.confirmPassword}
          />
        )}
        {!isSignup && !isForgot && (
          <div className="form-options">
            <label className="remember-option">
              <input
                type="checkbox"
                checked={remember}
                onChange={(event) => setRemember(event.target.checked)}
              />
              <span className="custom-checkbox" aria-hidden="true" />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-link" onClick={() => onNavigate("forgot")}>
              Forgot Password?
            </button>
          </div>
        )}
        <button className="submit-button" type="submit" disabled={loading}>
          {loading ? <span className="loader" aria-label="Loading" /> : isForgot ? "Send Reset Link" : isSignup ? "Create Account" : "Sign In"}
        </button>
      </form>

      {!isSignup && !isForgot && (
        <div className="google-area">
          <div className="divider"><span>or continue with</span></div>
          <GoogleButton />
        </div>
      )}

      <AnimatePresence>
        {feedback && (
          <motion.p
            className="form-feedback"
            role="status"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            {feedback}
          </motion.p>
        )}
      </AnimatePresence>

      <div className="auth-footer">
        {isSignup ? (
          <>Already have an account? <button type="button" className="text-link" onClick={() => onNavigate("login")}>Sign In</button></>
        ) : isForgot ? (
          <>Remember your password? <button type="button" className="text-link" onClick={() => onNavigate("login")}>Back to Sign In</button></>
        ) : (
          <>Don&apos;t have an account? <button type="button" className="text-link" onClick={() => onNavigate("signup")}>Sign Up</button></>
        )}
      </div>
    </motion.section>
  );
}
