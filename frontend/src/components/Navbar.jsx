import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../features/userSlice";
import logo from "../../public/logo1.png"; // Assuming you have a logo image

const Navbar = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user);

    const linkClasses = (path) =>
        `relative !text-white font-medium px-5 py-2 transition duration-300
     hover:text-yellow-300 hover:scale-105 inline-block
     ${location.pathname === path ? "text-yellow-300 font-bold" : ""}`;

    return (
        <nav className="bg-gradient-to-r from-purple-600 to-purple-800 p-4 shadow-lg">
            <div className="container mx-auto flex justify-between items-center text-white">
                {/* Logo */}
               <div className="logo-img">
                <img src={logo} alt="App Logo" className="h-10 w-auto" />

               </div>

                {/* Links & User Info */}
                <div className="flex space-x-10 items-center">
                    <Link to="/dashboard" className={linkClasses("/dashboard")}>
                        Dashboard
                    </Link>

                    {/* Show Login/Register if not logged in */}
                    {!user.isLoggedIn && (
                        <>
                            <Link to="/register" className={linkClasses("/register")}>
                                Register
                            </Link>
                            <Link to="/login" className={linkClasses("/login")}>
                                Login
                            </Link>
                        </>
                    )}

                    {/* Show Welcome + Logout if logged in */}
                    {user.isLoggedIn && (
                        <div className="flex items-center space-x-4">
                            <span className="text-yellow-200 font-semibold">
                                Welcome, {user.name}
                            </span>
                            <button
                                onClick={() => dispatch(logout())}
                                className="bg-yellow-300 text-black px-4 py-1 rounded-lg hover:bg-yellow-400 transition"
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
