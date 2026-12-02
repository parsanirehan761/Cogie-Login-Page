import AnimatedBackground from "../components/AnimatedBackground.jsx";
import BrandLogo from "../components/BrandLogo.jsx";
import LoginForm from "../components/LoginForm.jsx";

export default function Signup({ onNavigate }) {
  return (
    <main className="login-card">
      <section className="visual-panel">
        <AnimatedBackground />
        <div className="quote-label">
          <span>A WISE QUOTE</span>
          <i />
        </div>
        <div className="editorial-copy">
          <h2>Get<br />Everything<br />You Want</h2>
          <p>You can get everything you want if you work hard,<br className="desktop-break" /> trust the process, and stick to the plan.</p>
        </div>
      </section>
      <section className="form-panel">
        <div className="brand-position"><BrandLogo /></div>
        <LoginForm mode="signup" onNavigate={onNavigate} />
      </section>
    </main>
  );
}
