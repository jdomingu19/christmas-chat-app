// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ LogoutButton.jsx

// ?
import { BiLogOut } from "react-icons/bi";
import useLogout from "../../hooks/useLogout.js";

// ?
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

// ?
export default LogoutButton;
