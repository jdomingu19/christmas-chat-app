// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ HomePage.jsx

// ?
import MessageContainer from "../../components/message-container/MessageContainer.jsx";
import SideBar from "../../components/sidebar/SideBar.jsx";

// ?
const HomePage = () => {
  return (
    <div className="flex sm:h-[450px] md:h-[550px] rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">
      <SideBar />
      <MessageContainer />
    </div>
  );
};

// ?
export default HomePage;
