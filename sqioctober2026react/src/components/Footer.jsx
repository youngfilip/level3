import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__inner">
      <div className="site-footer__identity">
        <Link className="site-footer__brand" to="/" aria-label="Shopify home">
          Shopify
        </Link>
        <p>Browse the products in our store and find something you love.</p>
      </div>

      <nav className="site-footer__navigation" aria-label="Footer navigation">
        <Link to="/">Home</Link>
        <Link to="/product">Products</Link>
      </nav>
    </div>

    <div className="site-footer__base">
      <span>© {new Date().getFullYear()} Shopify</span>
      <span>Thanks for stopping by.</span>
    </div>
  </footer>
);

export default Footer;