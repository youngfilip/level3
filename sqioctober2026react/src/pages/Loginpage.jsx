import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/auth";
import Nav from "../components/Nav";
import "./SignupPage.css";

const loginSchema = Yup.object({
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

const Loginpage = () => {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = async (values) => {
    const result = await login({
      email: values.email.trim(),
      password: values.password,
    });

    if (result.success) {
      toast.success("Welcome back.");
      const destination = location.state?.from || "/";
      navigate(destination, { replace: true });
      return;
    }

    toast.error(result.message);
  };

  return (
    <>
      <Nav />
      <main className="signup-page">
        <section className="signup-card" aria-labelledby="login-title">
          <div className="signup-intro">
            <p className="signup-eyebrow">SHOPSY</p>
            <h1 id="login-title">Welcome back</h1>
            <p>Log in to view products and manage your profile.</p>
          </div>

          <Formik
            initialValues={{ email: "", password: "" }}
            validationSchema={loginSchema}
            onSubmit={handleLogin}
          >
            {({ errors, handleBlur, handleChange, touched, values }) => (
              <Form className="signup-form" noValidate>
                <FormField
                  id="email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  error={touched.email && errors.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <FormField
                  id="password"
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  value={values.password}
                  error={touched.password && errors.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <button className="signup-submit" type="submit" disabled={loading}>
                  {loading ? "Logging in..." : "Log in"}
                </button>
              </Form>
            )}
          </Formik>

          <p className="signup-login-link">
            Need an account? <Link to="/signup">Sign up</Link>
          </p>
        </section>
      </main>
    </>
  );
};

const FormField = ({ id, label, type = "text", error, ...inputProps }) => (
  <div className="form-field">
    <label htmlFor={id}>{label}</label>
    <input
      id={id}
      name={id}
      type={type}
      className={error ? "input-error" : ""}
      aria-invalid={Boolean(error)}
      aria-describedby={error ? `${id}-error` : undefined}
      {...inputProps}
    />
    {error && <p id={`${id}-error`} className="field-error">{error}</p>}
  </div>
);

export default Loginpage;