import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import SignIn from "./SignIn/SignIn";
import SignUp from "./SignUp/SignUp";
import { AuthProvider } from "./AuthContext";
import 'bootstrap/dist/css/bootstrap.min.css';
import Profile from "./Profie/Profile";

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
