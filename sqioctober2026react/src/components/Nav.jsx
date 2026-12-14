import { Link, useNavigate } from "react-router-dom";
import AppButton from "./AppButton";
import { useAuth } from "../context/auth";
import "./Nav.css";

const Nav = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Main navigation">
        <Link className="site-brand" to="/" aria-label="Shopsy home">
          SHOPSY
        </Link>

        <div className="site-nav-links">
          <Link to="/product">Products</Link>
          <Link to="/create-product">Create product</Link>
        </div>

        <div className="nav-account">
          {user ? (
            <>
              <Link className="nav-profile" to="/profile">
                <span>Welcome {user.firstname}</span>
                <img
                  src={user.profile_image || "/default-profile.svg"}
                  alt=""
                  onError={(event) => {
                    event.currentTarget.src = "/default-profile.svg";
                  }}
                />
              </Link>
              <AppButton
                text="Log out"
                bgColor="#dc2626"
                useBorder="8px"
                textColor="white"
                handleClick={handleLogout}
              />
            </>
          ) : (
            <>
              <Link className="nav-signup" to="/signup">Sign up</Link>
              <Link className="nav-login" to="/login">Log in</Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Nav;
