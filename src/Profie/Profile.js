import React, { useState } from "react";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const savedUser = JSON.parse(localStorage.getItem("user")) || {};

  const [fullName, setFullName] = useState(savedUser.name || "");
  const [mobile, setMobile] = useState(savedUser.mobile || "");
  const [email, setEmail] = useState(savedUser.email || "");
  const [dob, setDob] = useState(savedUser.dob || "");
  const [address, setAddress] = useState(savedUser.address || "");

  const [currentPasswordVisible, setCurrentPasswordVisible] = useState(false);
  const [newPasswordVisible, setNewPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const [currentPassword, setCurrentPassword] = useState(
    savedUser.password || ""
  );
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [alert, setAlert] = useState({ type: "", message: "" });

  const handleProfileSave = (e) => {
    e.preventDefault();

    const updatedUser = {
      ...savedUser,
      name: fullName,
      mobile: mobile,
      email: email,
      dob: dob,
      address: address,
    };

    localStorage.setItem("user", JSON.stringify(updatedUser));
    setAlert({ type: "success", message: "Profile updated successfully!" });

    setTimeout(() => navigate("/"), 800);
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();

    if (savedUser.password !== currentPassword) {
      setAlert({ type: "danger", message: "Current password is incorrect." });
      return;
    }

    if (!newPassword || !confirmPassword) {
      setAlert({ type: "warning", message: "Please fill in all fields." });
      return;
    }

    if (newPassword !== confirmPassword) {
      setAlert({ type: "warning", message: "New passwords do not match." });
      return;
    }

    if (newPassword.length < 6) {
      setAlert({
        type: "warning",
        message: "Password must be at least 6 characters long.",
      });
      return;
    }

    savedUser.password = newPassword;
    localStorage.setItem("user", JSON.stringify(savedUser));

    setAlert({ type: "success", message: "Password updated successfully!" });

    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="container py-5">
      <style>{`
        .profile-avatar {
          width: 96px;
          height: 96px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #fff;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
        }
        .card-transparent {
          background: linear-gradient(180deg, rgba(255,255,255,0.9), rgba(255,255,255,0.95));
        }
        .field-label {
          font-size: 0.85rem;
          color: #6c757d;
        }
      `}</style>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card shadow-sm card-transparent">
            <div className="card-body">
              <div className="d-flex align-items-center mb-4">
                <img
                  src="/images/download.jpeg"
                  alt="avatar"
                  className="profile-avatar me-3"
                />
                <div>
                  <h5 className="mb-0">{fullName || "User"}</h5>
                  <p className="mb-0 text-muted">Member since Jan 2023</p>
                </div>
              </div>

              {alert.message && (
                <div className={`alert alert-${alert.type} py-2`}>
                  {alert.message}
                </div>
              )}

              <form onSubmit={handleProfileSave}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="field-label">Full name</label>
                    <input
                      className="form-control"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="field-label">Mobile</label>
                    <input
                      type="tel"
                      className="form-control"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="field-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="col-md-6">
                    <label className="field-label">Date of birth</label>
                    <input
                      type="date"
                      className="form-control"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                    />
                  </div>

                  <div className="col-12">
                    <label className="field-label">Address</label>
                    <textarea
                      className="form-control"
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    ></textarea>
                  </div>

                  <div className="col-12 d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-outline-danger me-2"
                    >
                      Cancel
                    </button>
                    <button type="submit" className="btn btn-success">
                      Save
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title mb-3">Update Password</h5>

              <form onSubmit={handlePasswordUpdate}>
                <label className="field-label">Current password</label>
                <div className="input-group mb-3">
                  <input
                    type={currentPasswordVisible ? "text" : "password"}
                    className="form-control"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setCurrentPasswordVisible(!currentPasswordVisible)
                    }
                  >
                    {currentPasswordVisible ? <EyeSlash /> : <Eye />}
                  </button>
                </div>

                <label className="field-label">New password</label>
                <div className="input-group mb-3">
                  <input
                    type={newPasswordVisible ? "text" : "password"}
                    className="form-control"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() => setNewPasswordVisible(!newPasswordVisible)}
                  >
                    {newPasswordVisible ? <EyeSlash /> : <Eye />}
                  </button>
                </div>

                <label className="field-label">Confirm new password</label>
                <div className="input-group mb-3">
                  <input
                    type={confirmPasswordVisible ? "text" : "password"}
                    className="form-control"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={() =>
                      setConfirmPasswordVisible(!confirmPasswordVisible)
                    }
                  >
                    {confirmPasswordVisible ? <EyeSlash /> : <Eye />}
                  </button>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Change password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
