import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const signIn = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (storedUser && storedUser.email === email && storedUser.password === password) {
      setUser({ name: storedUser.name, email: storedUser.email });
      alert("Login successful!");
    } else {
      alert("Invalid email or password!");
    }
  };

  const signUp = (name, email, password) => {
    const existingUser = JSON.parse(localStorage.getItem("user"));
    if (existingUser && existingUser.email === email) {
      alert("User already exists. Please sign in.");
      return;
    }

    const newUser = { name, email, password };
    localStorage.setItem("user", JSON.stringify(newUser));
    alert("Registration successful! Please sign in.");
  };

  const logout = () => {
    setUser(null);
    alert("Logged out successfully!");
  };

  const saveProfile =()=>{
    
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
