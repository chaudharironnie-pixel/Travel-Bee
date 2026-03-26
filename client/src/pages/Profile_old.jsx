import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { showSuccess, showError, showWarning } from "../utils/toast";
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
import {
  getDownloadURL,
  getStorage,
  ref,
  uploadBytesResumable,
} from "firebase/storage";
import { app } from "../firebase";
import MyBookings from "./user/MyBookings";
import UpdateProfile from "./user/UpdateProfile";
import MyHistory from "./user/MyHistory";
import "./styles/Profile.css";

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

  const handleProfilePhoto = (photo) => {
    if (!photo) {
      showWarning("Please select a photo first!");
      return;
    }
    try {
      dispatch(updateUserStart());
      const storage = getStorage(app);
      const photoname = new Date().getTime() + photo.name.replace(/\s/g, "");
      const storageRef = ref(storage, `profile-photos/${photoname}`);
      const uploadTask = uploadBytesResumable(storageRef, photo);

      uploadTask.on(
        "state_changed",
        (snapshot) => {
          const progress = Math.floor(
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100
          );
          setPhotoPercentage(progress);
        },
        (error) => {
          console.log(error);
          dispatch(updateUserFailure("Failed to upload photo"));
          showError("Failed to upload photo. Please try again.");
        },
        () => {
          getDownloadURL(uploadTask.snapshot.ref).then(async (downloadUrl) => {
            try {
              const res = await fetch(
                `/api/user/update-profile-photo/${currentUser._id}`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                  },
                  body: JSON.stringify({ avatar: downloadUrl }),
                }
              );
              const data = await res.json();
              if (data?.success) {
                showSuccess(data?.message);
                setFormData({ ...formData, avatar: downloadUrl });
                dispatch(updateUserSuccess(data?.user));
                setProfilePhoto(null);
                setPhotoPercentage(0);
              } else {
                dispatch(updateUserFailure(data?.message));
                showError(data?.message || "Failed to update profile photo");
              }
            } catch (error) {
              console.log(error);
              dispatch(updateUserFailure("Failed to update profile photo"));
              showError("Failed to update profile photo. Please try again.");
            }
          });
        }
      );
    } catch (error) {
      console.log(error);
      dispatch(updateUserFailure("Failed to upload photo"));
      showError("Failed to upload photo. Please try again.");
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
      showSuccess(data?.message);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteAccount = async (e) => {
    e.preventDefault();
    const CONFIRM = confirm(
      "Are you sure ? the account will be permenantly deleted!"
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
          showError("Something went wrong!");
          return;
        }
        dispatch(deleteUserAccountSuccess());
        showSuccess(data?.message);
      } catch (error) {}
    }
  };

  return (
    <div className="flex w-full min-h-screen profile-container mt-16">
      {currentUser ? (
        <div className="w-full flex max-lg:flex-col">
          {/* Left Section - Profile Info */}
          <div className="lg:w-[35%] p-6 profile-left-section">
            <div className="flex flex-col items-center gap-4">
              <div className="profile-image-wrapper">
                <img
                  src={
                    (profilePhoto && URL.createObjectURL(profilePhoto)) ||
                    formData.avatar
                  }
                  alt="Profile photo"
                  className="w-48 h-48 rounded-full object-cover cursor-pointer"
                  onClick={() => fileRef.current.click()}
                  onMouseOver={() => {
                    document
                      .getElementById("photoLabel")
                      .classList.add("block");
                  }}
                  onMouseOut={() => {
                    document
                      .getElementById("photoLabel")
                      .classList.remove("block");
                  }}
                />
                <input
                  type="file"
                  name="photo"
                  id="photo"
                  hidden
                  ref={fileRef}
                  accept="image/*"
                  onChange={(e) => setProfilePhoto(e.target.files[0])}
                />
                <label
                  htmlFor="photo"
                  id="photoLabel"
                  className="w-48 bg-slate-700 bg-opacity-70 absolute bottom-0 p-2 text-center text-sm text-white font-semibold rounded-b-full cursor-pointer"
                  hidden
                >
                  Choose Photo
                </label>
              </div>
              {profilePhoto && (
                <button
                  onClick={() => handleProfilePhoto(profilePhoto)}
                  className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-opacity-90 transition-all"
                >
                  {loading ? `Uploading...(${photoPercentage}%)` : "Upload"}
                </button>
              )}
              <h1 className="text-white text-3xl font-bold mt-4">
                {currentUser.username}
              </h1>
              <p className="text-blue-100 text-lg">From booking to landing, we care.</p>
              
              <div className="w-full mt-6 space-y-3">
                <div className="profile-info-item">
                  <span className="text-white font-semibold">Email</span>
                  <div className="profile-info-bar">{currentUser.email}</div>
                </div>
                <div className="profile-info-item">
                  <span className="text-white font-semibold">Phone</span>
                  <div className="profile-info-bar">{currentUser.phone}</div>
                </div>
                <div className="profile-info-item">
                  <span className="text-white font-semibold">Address</span>
                  <div className="profile-info-bar">{currentUser.address}</div>
                </div>
              </div>

              <div className="w-full flex gap-3 mt-6">
                <button
                  onClick={handleLogout}
                  className="flex-1 text-red-600 bg-white font-semibold py-2 rounded-full hover:bg-red-50 transition-all"
                >
                  Log-out
                </button>
                <button
                  onClick={() => setActivePanelId(3)}
                  className="flex-1 text-white bg-blue-700 font-semibold py-2 rounded-full hover:bg-blue-800 transition-all"
                >
                  Edit Profile
                </button>
              </div>
              
              <button
                onClick={handleDeleteAccount}
                className="text-red-200 hover:text-white text-sm mt-4 hover:underline"
              >
                Delete account
              </button>
            </div>
          </div>

          {/* Right Section - Cards Grid */}
          <div className="lg:w-[65%] p-6 profile-right-section">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Bookings Card */}
              <div className="profile-card-box" onClick={() => setActivePanelId(1)}>
                <h3 className="text-xl font-bold mb-4">Bookings</h3>
                <div className="space-y-2">
                  <div className="">Track your active travel plans, schedules, and booking status.</div>
                  <div className=""></div>
                  <div className=""></div>
                </div>
              </div>

              {/* History Card */}
              <div className="profile-card-box" onClick={() => setActivePanelId(2)}>
                <h3 className="text-xl font-bold mb-4">History</h3>
                <div className="space-y-2">
                  <div className="">Memories of your pervious trips are stored here.</div>
                  <div className=""></div>
                  <div className=""></div>
                </div>
              </div>

              {/* Profile Details Card */}
              <div className="profile-card-box">
                <h3 className="text-xl font-bold mb-4">Details</h3>
                <div className="space-y-2">
                  <div className="">✈️ “Explore the world with ease.”</div>
                  <div className="">🌍 “Your journey starts with TravelBee.”</div>
                  <div className="">🧭 “Plan, Book, Travel.</div>
                </div>
              </div>

              {/* Settings Card */}
              <div className="profile-card-box" onClick={() => setActivePanelId(3)}>
                <h3 className="text-xl font-bold mb-4">Settings</h3>
                <div className="space-y-2">
                  <div className="">Control your profile settings and account options.</div>
                  <div className=""></div>
                  <div className=""></div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {activePanelId !== 0 && (
              <div className="mt-6 bg-white rounded-3xl p-6 shadow-xl">
                {activePanelId === 1 && <MyBookings />}
                {activePanelId === 2 && <MyHistory />}
                {activePanelId === 3 && <UpdateProfile />}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="w-full flex items-center justify-center">
          <p className="text-white text-xl">Login First</p>
        </div>
      )}
    </div>
  );
};

export default Profile;
