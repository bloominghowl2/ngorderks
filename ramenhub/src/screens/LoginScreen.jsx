import { useState } from "react";
import { COLORS, SHADOWS } from "../constants/colors";

export default function LoginScreen({ onLogin }) {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);

  const handleAuth = () => {
    setError("");

    if (!name || !email || !password) {
      setError("Please fill in all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    onLogin(email, name);
  };

  const handleDemoLogin = () => {
    onLogin("demo@ramenhub.com", "Demo User");
  };

  return (
    <div style={styles.container}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&DM+Sans:wght@400;500;600;700&display=swap');
        * { margin: 0; padding: 0; box-sizing: border-box; }
        input, button { font-family: 'DM Sans', sans-serif; -webkit-appearance: none; }
        @keyframes slideDown { from { transform: translateY(-20px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .slide-down { animation: slideDown 0.6s ease; }
        .fade-in { animation: fadeIn 0.4s ease; }
      `}</style>

      <div style={styles.bg} />

      <div style={styles.content} className="fade-in">
        {/* Logo Section */}
        <div style={styles.logoSection}>
          <div style={styles.logo}>🍜</div>
          <h1 style={styles.brandName}>RamenHub</h1>
          <p style={styles.tagline}>Authentic Japanese Ramen Delivered</p>
        </div>

        {/* Form Section */}
        <div style={styles.formSection} className="slide-down">
          <h2 style={styles.title}>{isSignUp ? "Create Account" : "Welcome Back"}</h2>

          {/* Name Field (Sign Up) */}
          {isSignUp && (
            <div style={styles.formGroup}>
              <label style={styles.label}>Full Name</label>
              <input
                style={styles.input}
                type="text"
                placeholder="John Tanaka"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          {/* Email Field */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAuth()}
            />
          </div>

          {/* Password Field */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              style={styles.input}
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleAuth()}
            />
          </div>

          {/* Error Message */}
          {error && <div style={styles.errorBox}>{error}</div>}

          {/* Submit Button */}
          <button style={styles.primaryBtn} onClick={handleAuth}>
            {isSignUp ? "Create Account" : "Sign In"}
          </button>

          {/* Toggle Sign Up / Sign In */}
          <div style={styles.toggleSection}>
            <span style={styles.toggleText}>
              {isSignUp ? "Already have an account? " : "Don't have an account? "}
            </span>
            <button
              style={styles.toggleBtn}
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError("");
              }}
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </div>

          {/* Demo Login */}
          <button style={styles.demoBtn} onClick={handleDemoLogin}>
            Demo Login
          </button>

          {/* Demo Credentials Info */}
          <div style={styles.infoBox}>
            <div style={styles.infoTitle}>🔑 Demo Credentials</div>
            <div style={styles.infoText}>Email: demo@ramenhub.com</div>
            <div style={styles.infoText}>Password: demo123</div>
          </div>
        </div>

        {/* Footer */}
        <div style={styles.footer}>
          <p style={styles.footerText}>
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: COLORS.bg,
    padding: "20px",
    fontFamily: "'DM Sans', sans-serif"
  },
  bg: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: COLORS.gradient.primary,
    opacity: 0.95,
    zIndex: 0
  },
  content: {
    position: "relative",
    width: "100%",
    maxWidth: 420,
    zIndex: 1
  },
  logoSection: {
    textAlign: "center",
    marginBottom: 40
  },
  logo: {
    fontSize: 56,
    marginBottom: 16,
    display: "inline-block",
    animation: "pulse 2s ease-in-out infinite"
  },
  brandName: {
    fontFamily: "'Merriweather', serif",
    fontSize: 36,
    fontWeight: 700,
    color: "#fff",
    marginBottom: 8
  },
  tagline: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.9)",
    letterSpacing: "0.5px"
  },
  formSection: {
    background: COLORS.card,
    borderRadius: 20,
    padding: 32,
    boxShadow: SHADOWS.xl
  },
  title: {
    fontSize: 24,
    fontWeight: 700,
    color: COLORS.primary,
    marginBottom: 28,
    textAlign: "center"
  },
  formGroup: {
    marginBottom: 18
  },
  label: {
    display: "block",
    fontSize: 13,
    fontWeight: 600,
    color: COLORS.textSecondary,
    marginBottom: 6,
    textTransform: "uppercase",
    letterSpacing: "0.5px"
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    border: `1px solid ${COLORS.border}`,
    borderRadius: 10,
    fontSize: 14,
    color: COLORS.text,
    transition: "all 0.3s ease",
    fontFamily: "'DM Sans', sans-serif"
  },
  errorBox: {
    background: "#FFE5E5",
    color: COLORS.danger,
    padding: 12,
    borderRadius: 10,
    fontSize: 13,
    marginBottom: 16,
    fontWeight: 500
  },
  primaryBtn: {
    width: "100%",
    padding: 14,
    background: COLORS.gradient.primary,
    color: "#fff",
    border: "none",
    borderRadius: 12,
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginBottom: 16
  },
  toggleSection: {
    textAlign: "center",
    marginBottom: 16,
    fontSize: 13
  },
  toggleText: {
    color: COLORS.textSecondary
  },
  toggleBtn: {
    background: "none",
    border: "none",
    color: COLORS.accent,
    fontWeight: 600,
    cursor: "pointer",
    fontSize: 13,
    padding: 0
  },
  demoBtn: {
    width: "100%",
    padding: 12,
    background: COLORS.bg,
    color: COLORS.accent,
    border: `2px solid ${COLORS.accent}`,
    borderRadius: 10,
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s ease",
    marginBottom: 16
  },
  infoBox: {
    background: "#FFF8F8",
    padding: 12,
    borderRadius: 10,
    borderLeft: `4px solid ${COLORS.accent}`
  },
  infoTitle: {
    fontSize: 12,
    fontWeight: 700,
    color: COLORS.primary,
    marginBottom: 6
  },
  infoText: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontFamily: "monospace",
    marginBottom: 3
  },
  footer: {
    textAlign: "center",
    marginTop: 20
  },
  footerText: {
    fontSize: 11,
    color: "rgba(255, 255, 255, 0.7)",
    lineHeight: 1.6
  }
};
