import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useAuth } from "../context/auth";
import Nav from "../components/Nav";
import "./SignupPage.css";
const signupSchema = Yup.object({
  firstname: Yup.string()
    .trim()
    .min(2, "First name must be at least 2 characters")
    .required("First name is required"),
  lastname: Yup.string()
    .trim()
    .min(2, "Last name must be at least 2 characters")
    .required("Last name is required"),
  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
});

const SignupPage = () => {
  const { signup, loading } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (values) => {
    const result = await signup({
      firstname: values.firstname.trim(),
      lastname: values.lastname.trim(),
      email: values.email.trim(),
      password: values.password,
    });

    if (result.success) {
      toast.success("Account created. Please verify your email.");
      navigate("/verify", {
        replace: true,
        state: { email: values.email.trim(), pendingVerification: true },
      });
      return;
    }

    toast.error(result.message);
  };

  return (
    <>
      <Nav />
      <main className="signup-page">
        <section className="signup-card" aria-labelledby="signup-title">
          <div className="signup-intro">
            <p className="signup-eyebrow">SHOPSY</p>
            <h1 id="signup-title">Create your account</h1>
            <p>Join to discover products made for everyday life.</p>
          </div>

          <Formik
            initialValues={{ firstname: "", lastname: "", email: "", password: "" }}
            validationSchema={signupSchema}
            onSubmit={handleSignup}
          >
            {({ errors, handleBlur, handleChange, touched, values }) => (
              <Form className="signup-form" noValidate>
                <div className="signup-name-fields">
                  <FormField
                    id="firstname"
                    label="First name"
                    value={values.firstname}
                    error={touched.firstname && errors.firstname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  <FormField
                    id="lastname"
                    label="Last name"
                    value={values.lastname}
                    error={touched.lastname && errors.lastname}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>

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
                  autoComplete="new-password"
                  value={values.password}
                  error={touched.password && errors.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />

                <button className="signup-submit" type="submit" disabled={loading}>
                  {loading ? "Creating account..." : "Create account"}
                </button>
              </Form>
            )}
          </Formik>

          <p className="signup-login-link">
            Already have an account? <Link to="/login">Log in</Link>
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

export default SignupPage;
