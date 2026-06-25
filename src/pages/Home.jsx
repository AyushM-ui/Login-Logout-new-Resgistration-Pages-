import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

function Home({ user }) {
  const navigate = useNavigate();
  const displayName = user.displayName || "User";

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  return (
    <div className="auth-page">
      <div className="auth-card auth-card--home">
        <div className="auth-header">
          <h1>Hello, {displayName}</h1>
          <p>Welcome to Firebase Authentication</p>
        </div>

        <div className="user-info">
          <div className="user-avatar">
            {displayName.charAt(0).toUpperCase()}
          </div>
          <p className="user-email">{user.email}</p>
        </div>

        <button type="button" className="btn btn-secondary" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Home;
