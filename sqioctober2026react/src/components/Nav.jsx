import { Link, useNavigate } from "react-router-dom"

import AppButton from "./AppButton";
import { useAuth } from "../context/auth";


const Nav = () => {

    const navigate = useNavigate();
    const { user, logout } = useAuth();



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

    return (
        <>

            <header style={style.header}>
                <nav style={style.nav}>

                    <div style={{ display: "flex", gap: '4em' }}>
                        <Link to={'/'}>
                            <img src="/bmw-m8-gran-coupe-3840x2160-18374.jpg" alt="logo" style={{ width: "56px" }} />
                        </Link>

                        <ul style={{ display: 'flex', alignItems: "center", gap: '2em', listStyle: "none" }}>
                            <li>
                                <Link to={'/product'} style={{ textDecoration: "none", color: 'black' }}>Products</Link>
                            </li>
                            <li>Create Product</li>
                            <li>Category</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    <div style={{ display: "flex", gap: "1em", alignItems: "center" }}>
                        {user ? (
                            <div style={style.userProfile}>
                                <span>Welcome {user.firstname}</span>
                                <img
                                    src={user.profile_image || "/default-profile.svg"}
                                    alt={`${user.firstname}'s profile`}
                                    style={style.profileImage}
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
                    </div>
                </nav>
            </header>



        </>
    )
}

const style = {
    header: {
        backgroundColor: "aliceblue",
        boxShadow: "0px 3px 8px 0px grey"
    },
    nav: {
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        padding: "0 20px"
    },
    userProfile: {
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontWeight: 600,
        color: "#0f172a",
    },
    profileImage: {
        width: "42px",
        height: "42px",
        borderRadius: "50%",
        objectFit: "cover",
        border: "2px solid #2563eb",
    },

    button: {
        padding: "12px 18px",
        border: "none",
        borderRadius: "5px",
        backgroundColor: "blue",
        color: "white",
        fontSize: "1.1em"

    }
}

export default Nav
