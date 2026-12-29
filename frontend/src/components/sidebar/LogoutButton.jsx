// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ LogoutButton.jsx

// Load the dependencies used by this module.
import { BiLogOut } from "react-icons/bi";
import useLogout from "../../hooks/useLogout.js";

// Render the LogoutButton component.
const LogoutButton = () => {
  const { loading, logout } = useLogout();

  return (
    <div className="mt-auto">
      {!loading ? (
        <BiLogOut
          className="size-6 text-white cursor-pointer"
          onClick={logout}
        />
      ) : (
        <span className="loading loading-spinner"></span>
      )}
    </div>
  );
};

// Export LogoutButton for use elsewhere.
export default LogoutButton;
