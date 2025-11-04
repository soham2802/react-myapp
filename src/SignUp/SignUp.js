import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../AuthContext";

export default function SignUp() {
  const { signUp } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignUp = (e) => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    signUp(name, email, password);

    navigate("/signin");
  };

  return (
    <>
      <nav style={{ margin: "20px" }}>
        <a href="/" style={{ marginRight: "10px" }}>Home</a>
      </nav>

      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className="card shadow-lg p-4 rounded-4 text-white"
          style={{
            width: "25rem",
            backgroundImage:
              "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8qn95JzE_SINaMXR7EZdvosZYGmKqiZv2wNSErzlbqYMvBaRe8HHMOcPdM8C9r8x30gw&usqp=CAU')",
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
            <h2 className="text-center mb-4">Sign Up</h2>
            <form onSubmit={handleSignUp}>
              <div className="mb-3">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Name"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Email"
                  required
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Password"
                  required
                />
              </div>
              <button className="btn btn-success w-100 rounded-3" type="submit">
                Sign Up
              </button>
            </form>
            <p className="text-center mt-3">
              Already have an account?{" "}
              <a
                href="/signin"
                className="text-warning"
                style={{ textDecoration: "none" }}
              >
                Sign In
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
