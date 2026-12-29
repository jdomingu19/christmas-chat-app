// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ HomePage.jsx

// Load the dependencies used by this module.
import MessageContainer from "../../components/messages/MessageContainer.jsx";
import SideBar from "../../components/sidebar/SideBar.jsx";

// Define HomePage.
const HomePage = () => {
  return (
    <div className="flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">
      <SideBar />
      <MessageContainer />
    </div>
  );
};

// Export HomePage for use elsewhere.
export default HomePage;
