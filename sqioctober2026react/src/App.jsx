import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./components/Footer";
import LandingPage from "./pages/LandingPage";
import Products from "./pages/Products";
import SignupPage from "./pages/SignupPage";
import Loginpage from "./pages/Loginpage";
import VerificationPage from "./pages/VerificationPage";
import ProfilePage from "./pages/ProfilePage";
import { AuthProvider } from "./context/AuthContext";
import { useAuth } from "./context/auth";

const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();
  const location = useLocation();
  return token
    ? children
    : <Navigate to="/login" replace state={{ from: location.pathname }} />;
};

function App() {
  return (
    <>
      <Router>
        <AuthProvider>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/product" element={<Products />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/login" element={<Loginpage />} />
            <Route path="/verify" element={<VerificationPage />} />
            <Route path="/verify/:email/:verificationToken" element={<VerificationPage />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <ProfilePage />
                </ProtectedRoute>
              }
            />
          </Routes>
          <Footer />
          <ToastContainer
            position="top-right"
            autoClose={4000}
            closeOnClick
            pauseOnFocusLoss
            draggable
            theme="colored"
          />
        </AuthProvider>
      </Router>
    </>
  );
}

export default App;
