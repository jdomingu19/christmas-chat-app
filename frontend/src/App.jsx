// Christmas Chat App ~ @jdomingu19
// Web Development Bootcamp ~ @burakorkmez
// Frontend ~ App.jsx

// ?
import HomePage from "./components/home/HomePage.jsx";
import LoginPage from "./components/login/LoginPage.jsx";
import SignupPage from "./components/signup/SignupPage.jsx";

// ?
const App = () => {
  return (
    <div className="p-4 h-screen flex items-center justify-center">
      {/* <LoginPage /> */}
      <SignupPage />
      {/* <HomePage /> */}
    </div>
  );
};

// ?
export default App;
