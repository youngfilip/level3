

import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Compass, Search, ShoppingBag } from "lucide-react";
import Nav from "../components/Nav";
import "./LandingPage.css";

const LandingPage = () => {
  return (
    <div className="landing-home">
      <Nav />

      <main>
        <section className="landing-hero" aria-labelledby="landing-title">
          <div className="landing-hero-copy">
            <p className="landing-eyebrow">A better way to browse</p>
            <h1 id="landing-title">Find something<br />you’ll love.</h1>
            <p className="landing-intro">
              Welcome to Shopify. Explore the products in our store and discover
              something that feels just right for you.
            </p>
            <Link className="landing-shop-link" to="/product">
              Shop Now <ArrowRight aria-hidden="true" size={18} />
            </Link>
            <p className="landing-note">A good find is just a browse away.</p>
          </div>

          <div className="landing-hero-image-wrap">
            <img
              className="landing-hero-image"
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1400&q=85"
              alt="Two shoppers browsing clothing together in a store"
              onError={(event) => {
                event.currentTarget.style.display = "none";
              }}
            />
            <div className="landing-image-caption">
              <span className="landing-caption-mark"><ShoppingBag aria-hidden="true" size={17} /></span>
              <span>Make room for a new favorite</span>
            </div>
          </div>
        </section>

        <section className="landing-benefits" aria-labelledby="benefits-title">
          <div className="landing-section-heading">
            <p className="landing-eyebrow">Your next great find</p>
            <h2 id="benefits-title">Shopping, made simple.</h2>
          </div>
          <div className="landing-benefit-list">
            <article className="landing-benefit">
              <span className="landing-benefit-icon"><Compass aria-hidden="true" size={21} /></span>
              <div>
                <h3>Easy to explore</h3>
                <p>Start here, then head straight to the full product collection.</p>
              </div>
            </article>
            <article className="landing-benefit">
              <span className="landing-benefit-icon"><Search aria-hidden="true" size={21} /></span>
              <div>
                <h3>See what’s available</h3>
                <p>Browse the products currently listed in the store.</p>
              </div>
            </article>
            <article className="landing-benefit">
              <span className="landing-benefit-icon"><ShoppingBag aria-hidden="true" size={21} /></span>
              <div>
                <h3>Find your next favorite</h3>
                <p>Take a look around and see what catches your eye.</p>
              </div>
            </article>
          </div>
        </section>

        <section className="landing-final-cta" aria-label="Explore products">
          <p>Ready when you are.</p>
          <Link to="/product" aria-label="Explore all products">
            Explore products <ArrowRight aria-hidden="true" size={17} />
          </Link>
        </section>
      </main>

    </div>
  );
};

export default LandingPage;