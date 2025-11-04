import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom"; // ✅ import navigate
import { AuthContext } from "../AuthContext";

function SignIn() {
  const { user, signIn, logout } = useContext(AuthContext);
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const navigate = useNavigate(); // ✅ initialize navigate

  const handleSignIn = (e) => {
    e.preventDefault();
    signIn(Email, Password);
    navigate("/");
  };

  // const handleLogout = () => {
  //   logout();
  //   navigate("/"); // ✅ redirect to home after logout
  // };

  return (
    <>

      <div className="d-flex justify-content-center align-items-center vh-100">
          <div
            className="card shadow-lg p-4 rounded-4 text-white"
            style={{
              width: "25rem",
              backgroundImage:
                "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRAGtL17v19ZHJqcxJHDOUJ2mmg_xm_jBH0zA&s')",
              backgroundSize: "25rem",
              backgroundPosition: "cover",
            }}
          >
            <div
              style={{
                backgroundColor: "rgba(0,0,0,0.5)",
                borderRadius: "12px",
                padding: "20px",
              }}
            >
              <h2 className="text-center mb-4">Sign In</h2>
              <form>
                <div className="mb-3">
                  <input
                    type="email"
                    value={Email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="form-control"
                    placeholder="Email"
                    required
                  />
                </div>
                <div className="mb-3">
                  <input
                    type="password"
                    value={Password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="form-control"
                    placeholder="Password"
                    required
                  />
                </div>
                <button
                  className="btn btn-primary w-100 rounded-3"
                  type="submit" onClick={handleSignIn}
                >
                  Sign In
                </button>
              </form>
            </div>
          </div>
      </div>
    </>
  );
}

export default SignIn;
