import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Nav from "../components/Nav";
import { useAuth } from "../context/auth";
import "./SignupPage.css";

const VerificationPage = () => {
  const { email: routeEmail, verificationToken } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { apiUrl, token } = useAuth();
  const [email, setEmail] = useState(routeEmail || location.state?.email || "");
  const [status, setStatus] = useState(
    verificationToken ? "verifying" : "waiting",
  );
  const [message, setMessage] = useState(
    verificationToken
      ? "Verifying your email..."
      : "Check your email for a verification link.",
  );

  useEffect(() => {
    if (!verificationToken || !routeEmail) return;

    let active = true;
    const verify = async () => {
      try {
        const res = await axios.get(
          `${apiUrl}/auth/verify/${encodeURIComponent(routeEmail)}/${verificationToken}`,
          { timeout: 15000 },
        );
        if (!active) return;
        setStatus("success");
        setMessage(res.data?.message || "Your email has been verified.");
        toast.success("Email verified successfully.");
      } catch (error) {
        if (!active) return;
        setStatus("error");
        setMessage(
          error?.response?.data?.message ||
            "This verification link is invalid or has expired.",
        );
      }
    };
    verify();
    return () => {
      active = false;
    };
  }, [apiUrl, routeEmail, verificationToken]);

  const resendVerification = async () => {
    if (!email.trim()) {
      setStatus("error");
      setMessage("Enter the email address used during registration.");
      return;
    }

    setStatus("resending");
    setMessage("Sending a new verification email...");
    try {
      const res = await axios.post(
        `${apiUrl}/auth/resend-verification`,
        { email: email.trim() },
        { timeout: 15000 },
      );
      setStatus("waiting");
      setMessage(res.data?.message || "A new verification email has been sent.");
      toast.success("Verification email sent.");
    } catch (error) {
      setStatus("error");
      setMessage(
        error?.response?.data?.message ||
          "Unable to resend the verification email.",
      );
    }
  };

  return (
    <>
      <Nav />
      <main className="signup-page">
        <section className="signup-card" aria-labelledby="verify-title">
          <div className="signup-intro">
            <p className="signup-eyebrow">EMAIL VERIFICATION</p>
            <h1 id="verify-title">
              {status === "success" ? "Email verified" : "Verify your email"}
            </h1>
            <p className={status === "error" ? "field-error" : ""} role="status">
              {message}
            </p>
          </div>

          {status !== "success" && (
            <>
              <div className="form-field">
                <label htmlFor="verification-email">Email address</label>
                <input
                  id="verification-email"
                  type="email"
                  value={email}
                  autoComplete="email"
                  onChange={(event) => setEmail(event.target.value)}
                />
              </div>
              <button
                className="signup-submit"
                type="button"
                onClick={resendVerification}
                disabled={status === "verifying" || status === "resending"}
                style={{ marginTop: "16px" }}
              >
                {status === "resending" ? "Sending..." : "Resend verification email"}
              </button>
            </>
          )}

          {status === "success" && (
            <button
              className="signup-submit"
              type="button"
              onClick={() => navigate(token ? "/" : "/login", { replace: true })}
            >
              {token ? "Continue" : "Proceed to login"}
            </button>
          )}
          {status !== "success" && (
            <p className="signup-login-link">
              <Link to="/login">Back to login</Link>
            </p>
          )}
        </section>
      </main>
    </>
  );
};

export default VerificationPage;
