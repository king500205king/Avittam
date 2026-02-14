import { useState } from "react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

const AuthModal = ({ open, onClose }: AuthModalProps) => {
  const [tab, setTab] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setEmail("");
      setPassword("");
      setName("");
      onClose();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4" onClick={onClose}>
      <div
        className="bg-card border border-border rounded-xl p-6 w-full max-w-md shadow-2xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {submitted ? (
          <div className="text-center py-8 animate-fade-in">
            <div className="text-4xl mb-3">🎉</div>
            <h3 className="text-xl font-bold text-primary">
              {tab === "login" ? "Welcome Back!" : "Account Created!"}
            </h3>
            <p className="text-muted-foreground mt-2">
              {tab === "login" ? "You're now logged in." : "Welcome to Avittam!"}
            </p>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex border-b border-border mb-5">
              <button
                onClick={() => setTab("login")}
                className={`flex-1 pb-3 text-sm font-semibold transition-colors border-b-2 ${
                  tab === "login" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => setTab("signup")}
                className={`flex-1 pb-3 text-sm font-semibold transition-colors border-b-2 ${
                  tab === "signup" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                }`}
              >
                Sign Up
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {tab === "signup" && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">Full Name</label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your name"
                  />
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-1">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  className="w-full rounded-md border border-input bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder="••••••••"
                />
              </div>
              <button
                type="submit"
                className="w-full px-4 py-2.5 rounded-md bg-gold-gradient text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
              >
                {tab === "login" ? "Log In" : "Create Account"}
              </button>
            </form>
            <p className="text-xs text-center text-muted-foreground mt-4">
              {tab === "login" ? "Don't have an account? " : "Already have an account? "}
              <button
                onClick={() => setTab(tab === "login" ? "signup" : "login")}
                className="text-primary hover:underline"
              >
                {tab === "login" ? "Sign up" : "Log in"}
              </button>
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthModal;
