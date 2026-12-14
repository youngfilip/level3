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
  const email = routeEmail || location.state?.email;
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
            <p className="verification-note">
              {email ? `Verification email sent to ${email}. ` : ""}
              Requesting another verification email is not available yet.
            </p>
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
