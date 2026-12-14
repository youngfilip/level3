import { Link } from "react-router-dom";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <>
      <Nav />
      <main className="landing-page">
        <section className="landing-hero">
          <div className="landing-copy">
            <p className="landing-eyebrow">WELCOME TO SHOPSY</p>
            <h1>Everyday finds.<br />A little more delightful.</h1>
            <p className="landing-description">
              Discover thoughtfully chosen products from our community of sellers.
            </p>
            <Link className="landing-cta" to="/product">Explore products</Link>
          </div>
          <div className="landing-image-wrap">
            <img
              className="landing-image"
              src="/heroimages/hero-image.jpeg"
              alt="A selection of products available at Shopsy"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;
