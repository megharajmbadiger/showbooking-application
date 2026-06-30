import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Ticket from "./pages/Ticket";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          padding: "15px",
          background: "#111",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: "center",
          alignItems: "center"
        }}
      >
        <Link style={linkStyle} to="/">Signup</Link>
        <Link style={linkStyle} to="/login">Login</Link>
        <Link style={linkStyle} to="/home">Home</Link>
        <Link style={linkStyle} to="/dashboard">My Bookings</Link>
        <Link style={linkStyle} to="/admin">Admin</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/ticket" element={<Ticket />} />
      </Routes>
    </BrowserRouter>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
  background: "#e50914",
  padding: "10px 14px",
  borderRadius: "8px",
  fontSize: "14px"
};

export default App;