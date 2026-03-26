import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../redux/user/userSlice.js";
import { useDispatch, useSelector } from "react-redux";
import { FaEnvelope, FaLock } from "react-icons/fa";
import "../styles/authStyles.css";
import { showAlert } from "../utils/customAlert";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.user);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // Reset loading state on component mount
  useEffect(() => {
    dispatch(loginFailure(null));
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
    // Clear error when user starts typing
    if (error) {
      dispatch(loginFailure(null));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Frontend validation - STOP if fields are empty
    if (!formData.email.trim()) {
      dispatch(loginFailure("Email is required"));
      return;
    }

    if (!formData.password.trim()) {
      dispatch(loginFailure("Password is required"));
      return;
    }

    try {
      dispatch(loginStart());

      // Add timeout to prevent infinite loading
      const timeoutId = setTimeout(() => {
        dispatch(loginFailure("Request timeout. Please try again."));
      }, 10000);

      const res = await fetch(`/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email.trim(),
          password: formData.password.trim(),
        }),
      });

      clearTimeout(timeoutId);
      const data = await res.json();
      console.log('Login response:', data);

      if (data?.success) {
        dispatch(loginSuccess(data?.user));
        showAlert("Login successful! Welcome back!", "success");
        navigate("/");
      } else {
        dispatch(loginFailure(data?.message || "Login failed. Please try again."));
      }
    } catch (err) {
      dispatch(loginFailure("Network error. Please check your connection."));
      console.error("Login error:", err);
    }
  };

  return (
    <div className="auth-background flex justify-center items-center min-h-screen mt-16">
      <form onSubmit={handleSubmit} className="w-full max-w-md px-4">
        <div className="auth-card flex flex-col p-8 w-full">
          <h1 className="auth-title text-4xl text-center mb-2">
            Welcome Back
          </h1>
          <p className="text-center text-gray-600 mb-6 text-sm">
            Sign in to continue your journey
          </p>

          <div className="input-group">
            <label htmlFor="email" className="input-label">
              <FaEnvelope className="inline mr-2" />
              Email Address
            </label>
            <input
              type="email"
              id="email"
              className="auth-input"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password" className="input-label">
              <FaLock className="inline mr-2" />
              Password
            </label>
            <input
              type="password"
              id="password"
              className="auth-input"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="auth-button mt-4"
          >
            {loading ? (
              <>
                <span className="auth-loading"></span>
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </button>

          <p className="text-center mt-6 text-sm text-gray-600">
            Don't have an account?{" "}
            <Link to="/signup" className="auth-link">
              Sign up here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;