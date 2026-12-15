import { Link, useLocation, useNavigate } from "react-router-dom"

import AppButton from "./AppButton";
import { useAuth } from "../context/auth";
import { useStore } from "../context/useStore";
import { Search, ShoppingCart } from "lucide-react";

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

.site-nav-links,
.site-nav-actions {
    display: flex;
    align-items: center;
    gap: 20px;
}

.site-nav-links {
    list-style: none;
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
    gap: 10px;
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

@media (max-width: 900px) {
    .site-nav {
        flex-wrap: wrap;
        justify-content: center;
    }

    .site-nav-links,
    .site-nav-actions {
        flex-wrap: wrap;
        justify-content: center;
        gap: 14px;
    }

    .site-search {
        width: min(55vw, 320px);
    }
}

@media (max-width: 520px) {
    .site-nav {
        gap: 12px;
        padding: 12px;
    }

    .site-nav-links,
    .site-nav-actions {
        width: 100%;
    }

    .site-nav-actions {
        justify-content: space-around;
    }

    .site-search {
        order: 1;
        width: 100%;
    }

    .site-user-profile > span {
        display: none;
    }
}
`;

const Nav = () => {

    const navigate = useNavigate();
    const location = useLocation();
    const { user, logout } = useAuth();
    const { searchTerm, setSearchTerm, cartCount } = useStore();


    const handleSignup = () => {
        navigate("/signup")
    };

    const handleLogin = () => {
        navigate('/login')
    }

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    const handleSearch = (event) => {
        event.preventDefault();
        if (location.pathname !== "/product") {
            navigate("/product");
        }
    };

    return (
        <>
            <style>{navStyles}</style>

            <header className="site-header">
                <nav className="site-nav">
                    <Link className="site-brand" to="/" aria-label="My Store home">
                        <img src="/bmw-m8-gran-coupe-3840x2160-18374.jpg" alt="My Store" />
                    </Link>

                    <ul className="site-nav-links">
                        <li><Link className="site-nav-link" to="/product">Products</Link></li>
                        <li><Link className="site-nav-link" to="/createproduct">Create Product</Link></li>
                    </ul>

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
                                <span>Welcome {user.firstname}</span>
                                <img
                                    src={user.profile_image || "/default-profile.svg"}
                                    alt={`${user.firstname}'s profile`}
                                    className="site-profile-image"
                                    role="button"
                                    tabIndex={0}
                                    onClick={() => navigate("/profile")}
                                    onKeyDown={(event) => {
                                        if (event.key === "Enter" || event.key === " ") {
                                            navigate("/profile");
                                        }
                                    }}
                                    onError={(event) => {
                                        event.currentTarget.src = "/default-profile.svg";
                                    }}
                                />
                                <AppButton
                                    text="Logout"
                                    bgColor="#dc2626"
                                    useBorder="8px"
                                    textColor="white"
                                    handleClick={handleLogout}
                                />
                            </div>
                        ) : (
                            <>
                                <AppButton
                                    text="signup"
                                    bgColor='blue'
                                    useBorder='8px'
                                    textColor='white'
                                    handleClick={handleSignup}
                                />

                                <AppButton
                                    text='login'
                                    useBorder="8px"
                                    handleClick={handleLogin}
                                />
                            </>
                        )}
                        <Link className="site-cart-link" to="/cart" aria-label={`Cart, ${cartCount} items`}>
                            <ShoppingCart aria-hidden="true" size={20} />
                            <span>Cart</span>
                            <span className="site-cart-count">{cartCount}</span>
                        </Link>
                    </div>
                </nav>
            </header>



        </>
    )
}

export default Nav
