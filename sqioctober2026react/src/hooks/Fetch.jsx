import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { useAuth } from "../context/auth";
import "./Products.css";

const Fetch = () => {
  const { apiUrl, token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const requestProducts = useCallback(async () => {
    const response = await axios.get(`${apiUrl}/products/getallproducts`, {
        headers: { Authorization: "Bearer " + token },
        timeout: 15000,
      });
    const items = response.data?.data?.products;
    if (!Array.isArray(items)) {
      throw new Error("The product response was incomplete.");
    }
    return items;
  }, [apiUrl, token]);

  const loadProducts = async () => {
    setLoading(true);
    setError("");

    try {
      setProducts(await requestProducts());
    } catch (requestError) {
      setError(
        requestError?.response?.data?.message ||
          requestError?.message ||
          "Unable to load products. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    requestProducts()
      .then((items) => {
        if (active) setProducts(items);
      })
      .catch((requestError) => {
        if (!active) return;
        setError(
          requestError?.response?.data?.message ||
            requestError?.message ||
            "Unable to load products. Please try again.",
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [requestProducts]);

  return (
    <main className="products-page">
      <header className="products-heading">
        <p className="products-eyebrow">THE SHOPSY COLLECTION</p>
        <h1>Find something you’ll love</h1>
        <p>Browse the latest products from our community of sellers.</p>
      </header>

      {loading ? (
        <div className="products-status" role="status" aria-live="polite">
          <span className="loading-spinner" aria-hidden="true" />
          <span>Loading products...</span>
        </div>
      ) : error ? (
        <section className="products-message products-error" role="alert">
          <h2>Products couldn’t be loaded</h2>
          <p>{error}</p>
          <button className="products-retry" type="button" onClick={loadProducts}>
            Try again
          </button>
        </section>
      ) : products.length === 0 ? (
        <section className="products-message">
          <h2>No products yet</h2>
          <p>Be the first to add something to the collection.</p>
          <Link className="products-retry" to="/create-product">
            Create a product
          </Link>
        </section>
      ) : (
        <section className="product-grid" aria-label="All products">
          {products.map((product) => (
            <article className="product-card" key={product._id || product.id}>
              <div className="product-image-wrap">
                <img
                  className="product-image"
                  src={product.product_image || "/heroimages/hero-image.jpeg"}
                  alt={product.title}
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = "/heroimages/hero-image.jpeg";
                  }}
                />
              </div>
              <div className="product-card-content">
                <h2>{product.title}</h2>
                <p className="product-description">{product.description}</p>
                <p className="product-price">
                  <span>Price</span>
                  {Number.isFinite(Number(product.price))
                    ? Number(product.price).toLocaleString()
                    : product.price}
                </p>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
};

export default Fetch;
