import "./index.css";
import Layout from "./components/Layout";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "./context/auth";
import Navbar from "./components/Navbar";

const App = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Layout>
      <Navbar token={token} onLogout={handleLogout} />
      <main className="py-8 sm:py-12">
        <Outlet />
      </main>
    </Layout>
  );
};

export default App;
