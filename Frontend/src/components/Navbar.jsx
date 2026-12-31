
import { ClipboardList } from "lucide-react";

function Navbar({ username }) {
  return (
    <nav className="navbar">
      <div className="brand">
        <ClipboardList />
        <h2>Task Manager</h2>
      </div>

      <p>Welcome, {username}</p>
    </nav>
  );
}

export default Navbar;
