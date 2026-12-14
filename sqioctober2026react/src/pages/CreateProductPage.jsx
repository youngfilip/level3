import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Nav from "../components/Nav";
import { useAuth } from "../context/auth";
import "./SignupPage.css";
import "./CreateProductPage.css";

const productSchema = Yup.object({
  title: Yup.string().trim().required("Product name is required"),
  description: Yup.string().trim().required("Description is required"),
  price: Yup.number()
    .typeError("Enter a valid price")
    .min(500, "Price must be at least 500")
    .max(99999, "Price must be less than 100000")
    .required("Price is required"),
  image: Yup.mixed()
    .required("Choose a product image")
    .test("supported-image", "Choose a JPG or PNG image", (file) =>
      file ? ["image/jpeg", "image/png"].includes(file.type) : false,
    )
    .test("image-size", "Image must be 5 MB or smaller", (file) =>
      file ? file.size <= 5 * 1024 * 1024 : false,
    ),
});

const CreateProductPage = () => {
  const { createProduct } = useAuth();
  const navigate = useNavigate();
  const [preview, setPreview] = useState("");

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleSubmit = async (values, { setSubmitting }) => {
    const result = await createProduct({
      title: values.title.trim(),
      description: values.description.trim(),
      price: values.price,
      image: values.image,
    });
    setSubmitting(false);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success("Product created successfully.");
    navigate("/product", { replace: true });
  };

  return (
    <>
      <Nav />
      <main className="signup-page create-product-page">
        <section className="signup-card create-product-card" aria-labelledby="create-product-title">
          <div className="signup-intro">
            <p className="signup-eyebrow">SELL WITH SHOPSY</p>
            <h1 id="create-product-title">Create a product</h1>
            <p>Add a product to the collection for shoppers to discover.</p>
          </div>

          <Formik
            initialValues={{ title: "", description: "", price: "", image: null }}
            validationSchema={productSchema}
            onSubmit={handleSubmit}
          >
            {({
              errors,
              handleBlur,
              handleChange,
              isSubmitting,
              setFieldTouched,
              setFieldValue,
              touched,
              values,
            }) => (
              <Form className="signup-form" noValidate>
                <FormField
                  id="title"
                  label="Product name"
                  value={values.title}
                  error={touched.title && errors.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="form-field">
                  <label htmlFor="description">Description</label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    value={values.description}
                    className={touched.description && errors.description ? "input-error" : ""}
                    aria-invalid={Boolean(touched.description && errors.description)}
                    aria-describedby={
                      touched.description && errors.description
                        ? "description-error"
                        : undefined
                    }
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {touched.description && errors.description && (
                    <p id="description-error" className="field-error">
                      {errors.description}
                    </p>
                  )}
                </div>
                <FormField
                  id="price"
                  label="Price"
                  type="number"
                  min="500"
                  max="99999"
                  step="any"
                  value={values.price}
                  error={touched.price && errors.price}
                  onChange={handleChange}
                  onBlur={handleBlur}
                />
                <div className="form-field">
                  <label htmlFor="product_image">Product image</label>
                  <input
                    id="product_image"
                    name="product_image"
                    type="file"
                    accept="image/jpeg,image/png"
                    className="product-file-input"
                    aria-invalid={Boolean(touched.image && errors.image)}
                    aria-describedby={
                      touched.image && errors.image ? "image-error" : "image-help"
                    }
                    onChange={(event) => {
                      const file = event.currentTarget.files?.[0] || null;
                      setFieldValue("image", file);
                      setFieldTouched("image", true, false);
                      setPreview(file ? URL.createObjectURL(file) : "");
                    }}
                    onBlur={() => setFieldTouched("image", true)}
                  />
                  <small id="image-help" className="product-image-help">
                    JPG or PNG, maximum 5 MB
                  </small>
                  {touched.image && errors.image && (
                    <p id="image-error" className="field-error">{errors.image}</p>
                  )}
                  {preview && (
                    <img className="product-preview" src={preview} alt="Product preview" />
                  )}
                </div>
                <button className="signup-submit" type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Creating product..." : "Create product"}
                </button>
              </Form>
            )}
          </Formik>

          <p className="signup-login-link">
            <Link to="/product">Back to products</Link>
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

export default CreateProductPage;
