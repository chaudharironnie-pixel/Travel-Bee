import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser, FaEnvelope, FaLock, FaMapMarkerAlt, FaPhone } from "react-icons/fa";
import "../styles/authStyles.css";
import { showAlert } from "../utils/customAlert";

const Signup = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    address: "",
    phone: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await axios.post(`/api/auth/signup`, formData);
      if (res?.data?.success) {
        showAlert(res?.data?.message || "Account created successfully!", "success");
        navigate("/login");
      } else {
        setError(res?.data?.message || "Something went wrong!");
        showAlert(res?.data?.message || "Something went wrong!", "error");
      }
    } catch (error) {
      const errorMsg = error?.response?.data?.message || "Something went wrong!";
      setError(errorMsg);
      showAlert(errorMsg, "error");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-background flex justify-center items-center py-8 mt-16">
      <form onSubmit={handleSubmit} className="w-full max-w-md px-4">
        <div className="auth-card flex flex-col p-8 w-full">
          <h1 className="auth-title text-4xl text-center mb-2">Create Account</h1>
          <p className="text-center text-gray-600 mb-6 text-sm">Join us and start your travel journey</p>
          
          <div className="input-group">
            <label htmlFor="username" className="input-label">
              <FaUser className="inline mr-2" />
              Username
            </label>
            <input
              type="text"
              id="username"
              className="auth-input"
              placeholder="Choose a username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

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
              required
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
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="address" className="input-label">
              <FaMapMarkerAlt className="inline mr-2" />
              Address
            </label>
            <textarea
              maxLength={200}
              id="address"
              className="auth-textarea"
              placeholder="Enter your address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <label htmlFor="phone" className="input-label">
              <FaPhone className="inline mr-2" />
              Phone Number
            </label>
            <input
              type="text"
              id="phone"
              className="auth-input"
              placeholder="Enter your phone number"
              value={formData.phone}
              onChange={handleChange}
              required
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
                Creating account...
              </>
            ) : (
              "Sign Up"
            )}
          </button>

          <p className="text-center mt-6 text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Signup;
