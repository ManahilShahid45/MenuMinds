import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { postApi } from "../services/api";

export default function AuthPage({ mode }) {
  const [form, setForm] = useState({
    restaurantName: "",
    ownerName: "",
    email: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const isRegister = mode === "register";

  async function submit(e) {
    e.preventDefault();
    setError("");
    setIsLoading(true);
    try {
      const payload = isRegister
        ? form
        : {
            email: form.email,
            password: form.password
          };
      const result = await postApi(`/auth/${isRegister ? "register" : "login"}`, payload);
      localStorage.setItem("menuminds_token", result.token);
      localStorage.setItem("menuminds_profile", JSON.stringify(result.restaurant));
      navigate("/app/onboarding");
    } catch {
      setError("Authentication failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <section className="auth-wrap">
      <article className="panel" style={{ width: '100%', maxWidth: '480px', padding: '48px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div className="sidebar-logo" style={{ marginBottom: '16px', fontSize: '1.5rem', letterSpacing: '-0.02em' }}>MenuMinds.</div>
          <h1 style={{ fontSize: '2.2rem', marginBottom: '8px', fontWeight: '800' }}>{isRegister ? "Establish Presence" : "Welcome Back"}</h1>
          <p className="muted" style={{ fontSize: '1rem', lineHeight: '1.5' }}>
            {isRegister
               ? "Join the network of elite data-driven restaurateurs."
               : "Access your restaurant's executive intelligence suite."}
          </p>
        </div>
        
        <form onSubmit={submit} style={{ display: 'grid', gap: '18px' }}>
          {isRegister && (
            <div style={{ display: 'grid', gap: '18px', animation: 'slideUpFade 0.4s ease forwards' }}>
              <input
                placeholder="Restaurant Legal Name"
                value={form.restaurantName}
                onChange={(e) => setForm({ ...form, restaurantName: e.target.value })}
                required
              />
              <input
                placeholder="Owner / Representative Name"
                value={form.ownerName}
                onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                required
              />
            </div>
          )}
          <input
            type="email"
            placeholder="Business Email Address"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Secure Access Key"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            minLength={6}
          />
          
          {error && (
            <div style={{ padding: '12px', background: 'rgba(218, 54, 51, 0.1)', borderRadius: '8px', border: '1px solid var(--danger)' }}>
              <p className="error-text" style={{ fontSize: '0.85rem', textAlign: 'center', margin: 0 }}>
                {error}
              </p>
            </div>
          )}

          <button className="btn btn-gold" type="submit" disabled={isLoading} style={{ width: '100%', padding: '16px', marginTop: '12px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {isLoading ? (
              <>
                <span className="loading-spinner"></span>
                Authenticating...
              </>
            ) : isRegister ? "Initialize Account" : "Secure Sign In"}
          </button>
        </form>
        
        <div style={{ marginTop: '40px', textAlign: 'center', borderTop: '1px solid var(--border)', paddingTop: '24px' }}>
          <p className="muted" style={{ fontSize: '0.95rem' }}>
            {isRegister ? "Already part of the network?" : "New to the platform?"}{" "}
            <Link className="gold" to={isRegister ? "/login" : "/register"} style={{ fontWeight: '700', marginLeft: '8px', textDecoration: 'underline', textUnderlineOffset: '4px' }}>
              {isRegister ? "Sign In" : "Register Now"}
            </Link>
          </p>
        </div>
      </article>
    </section>
  );
}
