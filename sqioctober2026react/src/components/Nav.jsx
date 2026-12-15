import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"

import AppButton from "./AppButton";
import { useAuth } from "../context/auth";
import { useStore } from "../context/useStore";
import { Menu, Search, ShoppingCart, X } from "lucide-react";

const navStyles = `
.site-header {
    background: aliceblue;
    box-shadow: 0 3px 8px grey;
}

.site-nav {
    display: flex;
    min-height: 76px;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    padding: 12px 24px;
}

.site-brand {
    color: #172554;
    font-size: 1.35rem;
    font-weight: 800;
    text-decoration: none;
    white-space: nowrap;
}

.site-brand img {
    display: block;
    width: 56px;
    height: auto;
}

.site-nav-menu {
    display: flex;
    order: 1;
    align-items: center;
}

.site-nav-links,
.site-nav-auth {
    display: flex;
    align-items: center;
    gap: 20px;
}

.site-nav-links {
    list-style: none;
}

.site-nav-actions {
    display: flex;
    order: 2;
    align-items: center;
    gap: 16px;
}

.site-nav-link {
    color: #172554;
    font-weight: 600;
    text-decoration: none;
    white-space: nowrap;
}

.site-search {
    display: flex;
    width: min(28vw, 320px);
    min-width: 180px;
    height: 40px;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: white;
}

.site-search input {
    width: 100%;
    min-width: 0;
    padding: 0 10px;
    border: 0;
    outline: 0;
    background: transparent;
}

.site-search button,
.site-cart-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    border: 0;
    background: transparent;
    color: #172554;
    cursor: pointer;
}

.site-search button {
    width: 42px;
    flex: 0 0 42px;
}

.site-cart-link {
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
}

.site-cart-count {
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    border-radius: 10px;
    background: #b9472e;
    color: white;
    font-size: 0.75rem;
    line-height: 20px;
    text-align: center;
}

.site-user-profile {
    display: flex;
    align-items: center;
    gap: 8px;
    color: #0f172a;
    font-weight: 600;
}

.site-profile-image {
    width: 42px;
    height: 42px;
    border: 2px solid #2563eb;
    border-radius: 50%;
    object-fit: cover;
    cursor: pointer;
}

.site-user-profile--anonymous {
    display: none;
}

.site-mobile-welcome {
    display: none;
}

.site-mobile-auth {
    display: none;
}

.site-desktop-auth {
    display: flex;
    align-items: center;
}

.site-nav-auth {
    display: flex;
    align-items: center;
    gap: 12px;
}

.site-nav-auth > button {
    padding: 10px 12px !important;
}

.site-nav-toggle {
    display: none;
    width: 42px;
    height: 42px;
    align-items: center;
    justify-content: center;
    border: 1px solid #cbd5e1;
    border-radius: 6px;
    background: white;
    color: #172554;
    cursor: pointer;
}

@media (max-width: 1120px) {
    .site-nav {
        display: grid;
        grid-template-columns: auto minmax(72px, 1fr) auto auto auto;
        align-items: center;
        gap: 8px;
        padding: 10px 16px;
    }

    .site-brand {
        grid-column: 1;
        grid-row: 1;
    }

    .site-nav-actions {
        display: contents;
    }

    .site-search {
        grid-column: 2;
        grid-row: 1;
        width: 100%;
        min-width: 0;
    }

    .site-user-profile {
        display: flex;
        grid-column: 3;
        grid-row: 1;
        justify-self: end;
        gap: 6px;
    }

    .site-user-profile--anonymous {
        display: flex;
    }

    .site-user-profile > span {
        display: none;
    }

    .site-desktop-auth {
        display: none;
    }

    .site-profile-image {
        width: 36px;
        height: 36px;
    }

    .site-cart-link {
        grid-column: 4;
        grid-row: 1;
        order: 0;
        gap: 4px;
    }

    .site-nav-toggle {
        display: inline-flex;
        grid-column: 5;
        grid-row: 1;
    }

    .site-nav-menu {
        display: none;
        grid-column: 1 / -1;
        grid-row: 2;
        justify-self: end;
        width: min(340px, calc(100vw - 24px));
        padding: 12px;
        border: 1px solid #dbe2ea;
        border-radius: 8px;
        background: white;
        box-shadow: 0 8px 20px rgb(15 23 42 / 12%);
        z-index: 2;
    }

    .site-nav-menu.is-open {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 12px;
    }

    .site-mobile-welcome {
        display: block;
        margin: 0;
        color: #0f172a;
        font-weight: 600;
    }

    .site-nav-links {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 8px;
        width: 100%;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    .site-nav-links li {
        min-width: 0;
    }

    .site-nav-link {
        display: block;
        width: 100%;
        min-height: 44px;
        padding: 12px 8px;
        border-radius: 6px;
        background: #f8fafc;
        text-align: left;
    }

    .site-nav-auth {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
    }

    .site-mobile-auth {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
    }

    .site-nav-auth > button {
        min-height: 42px;
    }
}

@media (max-width: 560px) {
    .site-nav {
        grid-template-columns: 40px minmax(72px, 1fr) 36px 38px 38px;
        gap: 4px;
        padding: 8px 10px;
    }

    .site-brand img {
        width: 40px;
    }

    .site-user-profile {
        gap: 2px;
    }

    .site-profile-image {
        width: 32px;
        height: 32px;
    }

    .site-cart-link {
        position: relative;
        width: 38px;
        height: 40px;
    }

    .site-cart-link > span:not(.site-cart-count) {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
    }

    .site-cart-count {
        position: absolute;
        top: -3px;
        right: -3px;
    }

    .site-nav-toggle {
        width: 38px;
        height: 40px;
    }
}

@media (max-width: 360px) {
    .site-nav {
        grid-template-columns: 36px minmax(60px, 1fr) 32px 34px 34px;
        gap: 3px;
        padding-right: 8px;
        padding-left: 8px;
    }

    .site-brand img {
        width: 36px;
    }

    .site-profile-image {
        width: 30px;
        height: 30px;
    }

    .site-cart-link,
    .site-nav-toggle {
        width: 34px;
    }
}
`;

const Nav = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { searchTerm, setSearchTerm, cartCount } = useStore();
    const [menuOpen, setMenuOpen] = useState(false);


    const handleSignup = () => {
        setMenuOpen(false);
        navigate("/signup")
    };

    const handleLogin = () => {
        setMenuOpen(false);
        navigate('/login')
    }

    const handleLogout = () => {
        setMenuOpen(false);
        logout();
        navigate("/", { replace: true });
    };

    const handleProfile = () => {
        setMenuOpen(false);
        navigate(user ? "/profile" : "/login");
    };

    const handleSearch = (event) => {
        event.preventDefault();
        setMenuOpen(false);
        if (location.pathname !== "/product") {
            navigate("/product");
        }
    };

    const renderAuthActions = () => user ? (
        <AppButton
            text="Logout"
            bgColor="#dc2626"
            useBorder="8px"
            textColor="white"
            handleClick={handleLogout}
        />
    ) : (
        <>
            <AppButton
                text="signup"
                bgColor="blue"
                useBorder="8px"
                textColor="white"
                handleClick={handleSignup}
            />
            <AppButton text="login" useBorder="8px" handleClick={handleLogin} />
        </>
    );

    return (
        <>
            <style>{navStyles}</style>

            <header className="site-header">
                <nav className="site-nav">
                    <Link className="site-brand" to="/" aria-label="My Store home" onClick={() => setMenuOpen(false)}>
                        <img src="/bmw-m8-gran-coupe-3840x2160-18374.jpg" alt="My Store" />
                    </Link>

                    <div className="site-nav-actions">
                        <form className="site-search" role="search" onSubmit={handleSearch}>
                            <input
                                type="search"
                                aria-label="Search products"
                                placeholder="Search products"
                                value={searchTerm}
                                onChange={(event) => setSearchTerm(event.target.value)}
                            />
                            <button type="submit" aria-label="Show matching products">
                                <Search aria-hidden="true" size={19} />
                            </button>
                        </form>

                        {user ? (
                            <div className="site-user-profile">
                                <img
                                    src={user.profile_image || "/default-profile.svg"}
                                    alt={`${user.firstname}'s profile`}
                                    className="site-profile-image"
                                    role="button"
                                    tabIndex={0}
                                    onClick={handleProfile}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            handleProfile();
                                        }
                                    }}
                                    onError={(event) => {
                                        event.currentTarget.src = "/default-profile.svg";
                                    }}
                                />
                                <span>Hi, {user.firstname}...</span>
                                <div className="site-desktop-auth">{renderAuthActions()}</div>
                            </div>
                        ) : (
                            <>
                                <div className="site-user-profile site-user-profile--anonymous">
                                    <img
                                        src="/default-profile.svg"
                                        alt="Sign in"
                                        className="site-profile-image"
                                        role="button"
                                        tabIndex={0}
                                        onClick={handleProfile}
                                        onKeyDown={(event) => {
                                            if (event.key === "Enter" || event.key === " ") handleProfile();
                                        }}
                                    />
                                </div>
                                <div className="site-desktop-auth">{renderAuthActions()}</div>
                            </>
                        )}

                        <Link className="site-cart-link" to="/cart" aria-label={`Cart, ${cartCount} items`} onClick={() => setMenuOpen(false)}>
                            <ShoppingCart aria-hidden="true" size={20} />
                            <span>Cart</span>
                            <span className="site-cart-count">{cartCount}</span>
                        </Link>
                    </div>

                    <button
                        className="site-nav-toggle"
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        aria-controls="site-nav-menu"
                        onClick={() => setMenuOpen((isOpen) => !isOpen)}
                    >
                        {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
                    </button>

                    <div id="site-nav-menu" className={`site-nav-menu${menuOpen ? " is-open" : ""}`}>
                        {user && <p className="site-mobile-welcome">Hi, {user.firstname}...</p>}
                        <ul className="site-nav-links">
                            <li><Link className="site-nav-link" to="/product" onClick={() => setMenuOpen(false)}>Products</Link></li>
                            <li><Link className="site-nav-link" to="/createproduct" onClick={() => setMenuOpen(false)}>Create Product</Link></li>
                        </ul>
                        <div className="site-mobile-auth">{renderAuthActions()}</div>
                    </div>
                </nav>
            </header>



        </>
    )
}

export default Nav
