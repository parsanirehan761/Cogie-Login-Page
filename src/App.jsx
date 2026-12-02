import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import "./styles/login.css";
import "./styles/responsive.css";

export default function App() {
  const [page, setPage] = useState(() =>
    window.location.pathname === "/signup" ? "signup" : "login",
  );

  function navigate(nextPage) {
    setPage(nextPage);
    window.history.replaceState(null, "", nextPage === "login" ? "/" : `/${nextPage}`);
  }

  return (
    <AnimatePresence mode="wait">
      <motion.div
        className="app-shell"
        key={page}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
      >
        {page === "signup" ? (
          <Signup onNavigate={navigate} />
        ) : (
          <Login onNavigate={navigate} />
        )}
      </motion.div>
    </AnimatePresence>
  );
}
