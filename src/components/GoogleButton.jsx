import { useState } from "react";

export default function GoogleButton() {
  const [message, setMessage] = useState("");

  return (
    <>
      <button
        className="google-button"
        type="button"
        onClick={() => setMessage("Google sign-in is unavailable until OAuth is configured.")}
      >
        <svg viewBox="0 0 48 48" aria-hidden="true">
          <path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.1v5h6.6c3.9-3.6 6.1-8.8 6.1-14.8Z" />
          <path fill="#FF3D00" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 1.9-6.9 1.9-5.3 0-9.8-3.6-11.4-8.4H5.8v5.1A20 20 0 0 0 24 44Z" />
          <path fill="#4CAF50" d="M12.6 27.7a12 12 0 0 1 0-7.4v-5.1H5.8a20 20 0 0 0 0 17.6l6.8-5.1Z" />
          <path fill="#1976D2" d="M24 11.9c3 0 5.7 1 7.8 3.1l5.9-5.9C34.1 5.8 29.5 4 24 4A20 20 0 0 0 5.8 15.2l6.8 5.1c1.6-4.8 6.1-8.4 11.4-8.4Z" />
        </svg>
        <span>Sign In with Google</span>
      </button>
      {message && <p className="oauth-note" role="status">{message}</p>}
    </>
  );
}
