import { Link } from "react-router-dom";
import { Camera, Music2 } from "lucide-react";
import "./Footer.css";

const SOCIAL_PROFILE_URLS = {
  tiktok: "",
  facebook: "",
  instagram: "",
};

const SocialProfile = ({ url, name, children }) => (
  url ? (
    <a className="site-footer__social-link" href={url} target="_blank" rel="noreferrer" aria-label={`${name} profile`}>
      {children}
    </a>
  ) : (
    <span className="site-footer__social-link" role="img" aria-label={`${name} profile URL not configured`}>
      {children}
    </span>
  )
);

const Footer = () => (
  <footer className="site-footer">
    <div className="site-footer__inner">
      <div className="site-footer__identity">
        <Link className="site-footer__brand" to="/" aria-label="Shopify home">
          Shopify
        </Link>
        <p>Browse the products in our store and find something you love.</p>
      </div>

      <div className="site-footer__socials" role="group" aria-label="Social media profiles">
        <SocialProfile url={SOCIAL_PROFILE_URLS.tiktok} name="TikTok">
          <Music2 aria-hidden="true" size={21} />
        </SocialProfile>
        <SocialProfile url={SOCIAL_PROFILE_URLS.facebook} name="Facebook">
          <span className="site-footer__facebook-mark" aria-hidden="true">f</span>
        </SocialProfile>
        <SocialProfile url={SOCIAL_PROFILE_URLS.instagram} name="Instagram">
          <Camera aria-hidden="true" size={21} />
        </SocialProfile>
      </div>
    </div>

    <div className="site-footer__base">
      <span>© {new Date().getFullYear()} Shopify</span>
      <span>Thanks for stopping by.</span>
    </div>
  </footer>
);

export default Footer;