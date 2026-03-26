import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  logOutStart,
  logOutSuccess,
  logOutFailure,
  deleteUserAccountStart,
  deleteUserAccountSuccess,
  deleteUserAccountFailure,
} from "../redux/user/userSlice";

import MyHistory from "./user/MyHistory";
import MyBookings from "./user/MyBookings";
import UpdateProfile from "./user/UpdateProfile";
import "./styles/Profile.css";
import { showAlert, showConfirm } from "../utils/customAlert";
import defaultProfileImg from "../assets/images/profile.png";

const Profile = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileRef = useRef(null);
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const [profilePhoto, setProfilePhoto] = useState(undefined);
  const [photoPercentage, setPhotoPercentage] = useState(0);
  const [activePanelId, setActivePanelId] = useState(1);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    address: "",
    phone: "",
    avatar: "",
  });

  useEffect(() => {
    if (currentUser !== null) {
      setFormData({
        username: currentUser.username,
        email: currentUser.email,
        address: currentUser.address,
        phone: currentUser.phone,
        avatar: currentUser.avatar,
      });
    }
  }, [currentUser]);

  const handleProfilePhoto = async (photo) => {
    if (!photo) {
      showAlert("Please select a photo first!", "warning");
      return;
    }
    try {
      dispatch(updateUserStart());
      
      const uploadData = new FormData();
      uploadData.append("avatar", photo);

      const res = await fetch(`/api/user/update-profile-photo/${currentUser._id}`, {
        method: "POST",
        body: uploadData,
        credentials: "include",
      });
      
      const data = await res.json();
      if (data?.success) {
        showAlert(data?.message || "Profile photo updated successfully!", "success");
        setFormData((prevData) => ({ ...prevData, avatar: data.user.avatar }));
        dispatch(updateUserSuccess(data?.user));
        setProfilePhoto(null);
        setPhotoPercentage(0);
      } else {
        dispatch(updateUserFailure(data?.message));
        showAlert(data?.message || "Failed to update profile photo", "error");
      }
    } catch (error) {
      console.log(error);
      dispatch(updateUserFailure("Failed to update profile photo"));
      showAlert("Failed to update profile photo. Please try again.", "error");
    }
  };

  const handleLogout = async () => {
    try {
      dispatch(logOutStart());
      const res = await fetch("/api/auth/logout");
      const data = await res.json();
      if (data?.success !== true) {
        dispatch(logOutFailure(data?.message));
        return;
      }
      dispatch(logOutSuccess());
      navigate("/login");
      showAlert(data?.message || "Logged out successfully!", "success");
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    const CONFIRM = await showConfirm(
      "Are you sure? The account will be permanently deleted!"
    );
    if (CONFIRM) {
      try {
        dispatch(deleteUserAccountStart());
        const res = await fetch(`/api/user/delete/${currentUser._id}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (data?.success === false) {
          dispatch(deleteUserAccountFailure(data?.message));
          showAlert("Something went wrong!", "error");
          return;
        }
        dispatch(deleteUserAccountSuccess());
        showAlert(data?.message || "Account deleted successfully!", "success");
      } catch (error) {
        showAlert("Failed to delete account", "error");
      }
    }
  };

  return (
    <div className="profile-page-wrapper page-content">
      {currentUser ? (
        <>
          {/* Hero Banner */}
          <div className="profile-hero-banner">
            <div className="profile-hero-overlay"></div>
          </div>
          
          <div className="profile-content-wrapper">
            {/* Left Profile Card */}
            <div className="profile-left-card">
              <div className="profile-avatar-section">
                <div className="profile-image-wrapper">
                  <img
                    src={formData.avatar || defaultProfileImg}
                    alt="Profile"
                    className="profile-main-avatar"
                    onClick={() => fileRef.current.click()}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = defaultProfileImg;
                    }}
                  />
                  <input
                    type="file"
                    ref={fileRef}
                    hidden
                    accept="image/*"
                    onChange={(e) => setProfilePhoto(e.target.files[0])}
                  />
                </div>
                {profilePhoto && (
                  <button
                    onClick={() => handleProfilePhoto(profilePhoto)}
                    className="upload-photo-btn"
                  >
                    {loading ? `${photoPercentage}%` : "Upload"}
                  </button>
                )}
              </div>
              
              <h2 className="profile-user-name">{currentUser.username}</h2>
              <p className="profile-user-role">Traveler at TravelBee</p>
              
              <div className="profile-contact-info">
                <div className="contact-item">
                  <span>📍</span> {currentUser.address || 'Not provided'}
                </div>
                <div className="contact-item">
                  <span>📧</span> {currentUser.email}
                </div>
              </div>
              
              <button onClick={() => setActivePanelId(3)} className="profile-chat-btn">
                💬 Edit Profile
              </button>
              
              <div className="profile-rating">
                <div className="rating-number">4.5</div>
                <div className="rating-stars">⭐⭐⭐⭐⭐</div>
                <div className="rating-reviews">124 reviews</div>
              </div>
              
              <button onClick={handleLogout} className="profile-logout-btn">
                🚪 Logout
              </button>
              
              <button onClick={handleDeleteAccount} className="profile-delete-link">
                Delete account
              </button>
            </div>
            
            {/* Right Content Area */}
            <div className="profile-right-content">
              {/* Action Cards */}
              <div className="profile-action-cards">
                <div className="action-card booking-card" onClick={() => setActivePanelId(1)}>
                  <div className="card-icon">📅</div>
                  <h3>My Bookings</h3>
                  <p>Track your active travel plans</p>
                  <div className="card-stats">
                    <div className="stat-item">
                      <span className="stat-number">3</span>
                      <span className="stat-label">Active</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                      <span className="stat-number">12</span>
                      <span className="stat-label">Total</span>
                    </div>
                  </div>
                  <div className="card-action">View Details →</div>
                </div>
                <div className="action-card history-card" onClick={() => setActivePanelId(2)}>
                  <div className="card-icon">🕒</div>
                  <h3>Travel History</h3>
                  <p>View your past adventures</p>
                  <div className="card-stats">
                    <div className="stat-item">
                      <span className="stat-number">9</span>
                      <span className="stat-label">Completed</span>
                    </div>
                    <div className="stat-divider"></div>
                    <div className="stat-item">
                      <span className="stat-number">5</span>
                      <span className="stat-label">Countries</span>
                    </div>
                  </div>
                  <div className="card-action">View History →</div>
                </div>
              </div>
              
              {/* Content Display */}
              {activePanelId !== 0 && (
                <div className="profile-content-display">
                  {activePanelId === 1 && <MyBookings />}
                  {activePanelId === 2 && <MyHistory />}
                  {activePanelId === 3 && <UpdateProfile />}
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <div className="w-full flex items-center justify-center min-h-screen">
          <p className="text-white text-xl">Login First</p>
        </div>
      )}
    </div>
  );
};

export default Profile;
