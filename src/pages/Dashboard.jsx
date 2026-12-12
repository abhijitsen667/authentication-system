import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <h2>Authentication System</h2>
        <button onClick={handleLogout}>Logout</button>
      </nav>

      <div className="dashboard-content">
        <h1>Welcome, {user?.username}!</h1>
        <p>You have successfully logged in.</p>

        <div className="dashboard-box">
          <h3>Dashboard</h3>
          <p>Authentication Status: Active</p>
          <p>User: {user?.username}</p>
          <p>JWT Token Simulation: Generated</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;