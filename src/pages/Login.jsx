import { useState } from "react";
import { motion } from "motion/react";
import AnimatedBackground from "../components/AnimatedBackground.jsx";
import BrandLogo from "../components/BrandLogo.jsx";
import LoginForm from "../components/LoginForm.jsx";

export default function Login({ onNavigate }) {
  const [mode, setMode] = useState("login");

  function navigate(nextPage) {
    if (nextPage === "signup") onNavigate(nextPage);
    else setMode(nextPage);
  }

  return (
    <main className="login-card">
      <section className="visual-panel">
        <AnimatedBackground />
        <div className="quote-label">
          <span>A WISE QUOTE</span>
          <i />
        </div>
        <motion.div
          className="editorial-copy"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h2>Get<br />Everything<br />You Want</h2>
          <p>You can get everything you want if you work hard,<br className="desktop-break" /> trust the process, and stick to the plan.</p>
        </motion.div>
      </section>

      <section className="form-panel">
        <motion.div
          className="brand-position"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.15 }}
        >
          <BrandLogo />
        </motion.div>
        <LoginForm mode={mode} onNavigate={navigate} />
      </section>
    </main>
  );
}
