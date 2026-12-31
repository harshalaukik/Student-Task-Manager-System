import { useState } from 'react';
import Login from "./pages/Login";
import Registration from './pages/Registration';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState("login");

  const [user, setUser] = useState(() => {
    const savedUser = sessionStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const handleLogin = (userData) => {
  

  if (!userData.token) {
    console.error("JWT token is missing from login response");
    return;
  }

  sessionStorage.setItem("token", userData.token);

  const loggedInUser = {
    id: userData.id,
    username: userData.username,
    email: userData.email
  };

  sessionStorage.setItem("user", JSON.stringify(loggedInUser));

  setUser(loggedInUser);
  setCurrentPage("dashboard");
};

  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");

    setUser(null);
    setCurrentPage("login");
  };

 const isAuthenticated =
  Boolean(user) && Boolean(sessionStorage.getItem("token"));

if (isAuthenticated) {
  return (
    <Dashboard
      user={user}
      onLogout={handleLogout}
    />
  );
}

  if (currentPage === "registration") {
    return (
      <Registration
        onSwitch={() => setCurrentPage("login")}
      />
    );
  }

  return (
    <Login
      onSwitch={() => setCurrentPage("registration")}
      onLogin={handleLogin}
    />
  );
}

export default App;