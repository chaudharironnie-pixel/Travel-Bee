import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  updateUserStart,
  updateUserSuccess,
  updateUserFailure,
  updatePassStart,
  updatePassSuccess,
  updatePassFailure,
} from "../../redux/user/userSlice";
import { showAlert } from "../../utils/customAlert";

const UpdateProfile = () => {
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [updateProfileDetailsPanel, setUpdateProfileDetailsPanel] =
    useState(true);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    address: "",
    phone: "",
    avatar: "",
  });
  const [updatePassword, setUpdatePassword] = useState({
    oldpassword: "",
    newpassword: "",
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handlePass = (e) => {
    setUpdatePassword({
      ...updatePassword,
      [e.target.id]: e.target.value,
    });
  };

  const updateUserDetails = async (e) => {
    e.preventDefault();
    if (
      currentUser.username === formData.username &&
      currentUser.email === formData.email &&
      currentUser.address === formData.address &&
      currentUser.phone === formData.phone
    ) {
      showAlert("Change at least 1 field to update details", "warning");
      return;
    }
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updateUserFailure(data?.message));
        showAlert(data?.message || "Update failed", "error");
        return;
      }
      if (data.success) {
        showAlert(data?.message || "Profile updated successfully!", "success");
        dispatch(updateUserSuccess(data?.user));
        return;
      }
      dispatch(updateUserFailure("Update failed"));
      showAlert(data?.message || "Update failed", "error");
    } catch (error) {
      console.log(error);
      dispatch(updateUserFailure("Update failed"));
      showAlert("Update failed. Please try again.", "error");
    }
  };

  const updateUserPassword = async (e) => {
    e.preventDefault();
    if (
      updatePassword.oldpassword === "" ||
      updatePassword.newpassword === ""
    ) {
      showAlert("Enter a valid password", "warning");
      return;
    }
    if (updatePassword.oldpassword === updatePassword.newpassword) {
      showAlert("New password can't be same!", "warning");
      return;
    }
    try {
      dispatch(updatePassStart());
      const res = await fetch(`/api/user/update-password/${currentUser._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatePassword),
      });
      const data = await res.json();
      if (data.success === false) {
        dispatch(updatePassFailure(data?.message));
        showAlert(data?.message || "Password update failed", "error");
        return;
      }
      dispatch(updatePassSuccess());
      showAlert(data?.message || "Password updated successfully!", "success");
      setUpdatePassword({
        oldpassword: "",
        newpassword: "",
      });
    } catch (error) {
      console.log(error);
      dispatch(updatePassFailure("Password update failed"));
      showAlert("Password update failed. Please try again.", "error");
    }
  };

  return (
    <div className="updateProfile w-full p-3 m-1 transition-all duration-300 flex justify-center">
      {updateProfileDetailsPanel === true ? (
        <div className="update-profile-card">
          <h1 className="update-profile-title">Update Profile</h1>
          <div className="update-form-group">
            <label htmlFor="username" className="update-form-label">
              Username:
            </label>
            <input
              type="text"
              id="username"
              className="update-form-input"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className="update-form-group">
            <label htmlFor="email" className="update-form-label">
              Email:
            </label>
            <input
              type="email"
              id="email"
              className="update-form-input"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="update-form-group">
            <label htmlFor="address" className="update-form-label">
              Address:
            </label>
            <textarea
              maxLength={200}
              type="text"
              id="address"
              className="update-form-input resize-none"
              value={formData.address}
              onChange={handleChange}
            />
          </div>
          <div className="update-form-group">
            <label htmlFor="phone" className="update-form-label">
              Phone:
            </label>
            <input
              type="text"
              id="phone"
              className="update-form-input"
              value={formData.phone}
              onChange={handleChange}
            />
          </div>
          <button
            disabled={loading}
            onClick={updateUserDetails}
            className="update-btn-primary"
          >
            {loading ? "Loading..." : "Update"}
          </button>
          <button
            disabled={loading}
            type="button"
            onClick={() => setUpdateProfileDetailsPanel(false)}
            className="update-btn-secondary"
          >
            {loading ? "Loading..." : "Change Password"}
          </button>
        </div>
      ) : (
        <div className="update-profile-card">
          <h1 className="update-profile-title">Change Password</h1>
          <div className="update-form-group">
            <label htmlFor="oldpassword" className="update-form-label">
              Enter old password:
            </label>
            <input
              type="password"
              id="oldpassword"
              className="update-form-input"
              value={updatePassword.oldpassword}
              onChange={handlePass}
            />
          </div>
          <div className="update-form-group">
            <label htmlFor="newpassword" className="update-form-label">
              Enter new password:
            </label>
            <input
              type="password"
              id="newpassword"
              className="update-form-input"
              value={updatePassword.newpassword}
              onChange={handlePass}
            />
          </div>
          <button
            disabled={loading}
            onClick={updateUserPassword}
            className="update-btn-primary"
          >
            {loading ? "Loading..." : "Update Password"}
          </button>
          <button
            disabled={loading}
            onClick={() => {
              setUpdateProfileDetailsPanel(true);
              setUpdatePassword({
                oldpassword: "",
                newpassword: "",
              });
            }}
            type="button"
            className="update-btn-secondary"
          >
            {loading ? "Loading..." : "Back"}
          </button>
        </div>
      )}
    </div>
  );
};

export default UpdateProfile;
