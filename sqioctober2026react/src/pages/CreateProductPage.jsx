import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Nav from "../components/Nav";
import { useAuth } from "../context/auth";
import "./SignupPage.css";

const CreateProductPage = () => {
  const { apiUrl, token } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      const formData = new FormData(event.currentTarget);
      await axios.post(`${apiUrl}/products/createproduct`, formData, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 30000,
      });
      toast.success("Product uploaded successfully.");
      navigate("/product");
    } catch (error) {
      toast.error(
        error.response?.data?.message || error.message || "Unable to upload product.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Nav />
      <main className="signup-page">
        <section className="signup-card" aria-labelledby="create-product-title">
          <div className="signup-intro">
            <p className="signup-eyebrow">VENDOR</p>
            <h1 id="create-product-title">Create Product</h1>
            <p>Add product details and an image to list it in the store.</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="product-title">Product name</label>
              <input id="product-title" name="title" type="text" required maxLength={120} />
            </div>
            <div className="form-field">
              <label htmlFor="product-description">Description</label>
              <textarea
                id="product-description"
                name="description"
                required
                rows={5}
                maxLength={2000}
              />
            </div>
            <div className="form-field">
              <label htmlFor="product-price">Price (€)</label>
              <input
                id="product-price"
                name="price"
                type="number"
                min="500"
                max="100000"
                step="0.01"
                required
              />
            </div>
            <div className="form-field">
              <label htmlFor="product-image">Product image</label>
              <input
                id="product-image"
                name="product_image"
                type="file"
                accept="image/jpeg,image/png"
                required
              />
              <small>JPG or PNG, up to 5 MB.</small>
            </div>
            <button className="signup-submit" type="submit" disabled={submitting}>
              {submitting ? "Uploading..." : "Upload Product"}
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export default CreateProductPage;